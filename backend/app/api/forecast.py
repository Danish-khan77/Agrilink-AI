from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from datetime import datetime, timedelta
import joblib
import pandas as pd
import numpy as np
from pathlib import Path

from app.schemas import (
    DemandForecastRequest, DemandForecastResponse,
    DemandForecastHistoryRequest, DemandForecastHistoryResponse
)

router = APIRouter()

# Model directory
MODEL_DIR = Path(__file__).parent.parent.parent.parent / "models"

# Global variables for lazy loading
_models = {}
_scalers = {}
_encoders = {}
_feature_cols = None
_df_hist = None


def load_models():
    """Load models and artifacts lazily."""
    global _models, _scalers, _encoders, _feature_cols, _df_hist
    
    if _models:
        return
    
    try:
        for h in [1, 7, 14, 30]:
            _models[f'{h}d'] = joblib.load(MODEL_DIR / f'demand_model_{h}d.pkl')
            _scalers[f'{h}d'] = joblib.load(MODEL_DIR / f'scaler_{h}d.pkl')
        
        _encoders['commodity'] = joblib.load(MODEL_DIR / 'le_commodity.pkl')
        _encoders['market'] = joblib.load(MODEL_DIR / 'le_market.pkl')
        _encoders['district'] = joblib.load(MODEL_DIR / 'le_district.pkl')
        _encoders['state'] = joblib.load(MODEL_DIR / 'le_state.pkl')
        _encoders['variety'] = joblib.load(MODEL_DIR / 'le_variety.pkl')
        _encoders['grade'] = joblib.load(MODEL_DIR / 'le_grade.pkl')
        _feature_cols = joblib.load(MODEL_DIR / 'feature_cols.pkl')
        
        # Load historical data for lag features
        _df_hist = pd.read_parquet(MODEL_DIR / 'historical_data.parquet')
        _df_hist['date'] = pd.to_datetime(_df_hist['date'])
        
    except FileNotFoundError as e:
        raise HTTPException(
            status_code=503,
            detail=f"Model files not found. Please train the model first. Error: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error loading models: {str(e)}"
        )


def encode_safe(encoder, value, default=0):
    """Safely encode a value, returning default if not seen during training."""
    try:
        return encoder.transform([value])[0]
    except ValueError:
        return default


@router.post("", response_model=DemandForecastResponse)
async def forecast_demand(request: DemandForecastRequest):
    """
    Predict demand for a commodity at a specific market for different horizons.
    
    Horizons: 1 day, 7 days, 14 days, 30 days (1 month)
    """
    load_models()
    
    # Get historical data for this commodity/market
    mask = (_df_hist['commodity'] == request.commodity) & (_df_hist['market'] == request.market)
    group_data = _df_hist[mask].sort_values('date')
    
    if len(group_data) == 0:
        raise HTTPException(
            status_code=404,
            detail=f"No historical data found for {request.commodity} at {request.market}"
        )
    
    latest = group_data.iloc[-1]
    forecast_date = pd.to_datetime(request.forecast_date)
    
    # Build feature vector
    features = {
        'commodity_encoded': encode_safe(_encoders['commodity'], request.commodity),
        'market_encoded': encode_safe(_encoders['market'], request.market),
        'district_encoded': encode_safe(_encoders['district'], request.district),
        'state_encoded': encode_safe(_encoders['state'], request.state),
        'variety_encoded': encode_safe(_encoders['variety'], request.variety),
        'grade_encoded': encode_safe(_encoders['grade'], request.grade),
        'year': forecast_date.year,
        'month': forecast_date.month,
        'day': forecast_date.day,
        'day_of_week': forecast_date.dayofweek,
        'day_of_year': forecast_date.dayofyear,
        'week_of_year': forecast_date.isocalendar().week,
        'quarter': forecast_date.quarter,
        'is_month_start': int(forecast_date.is_month_start),
        'is_month_end': int(forecast_date.is_month_end),
        'is_quarter_start': int(forecast_date.is_quarter_start),
        'is_quarter_end': int(forecast_date.is_quarter_end),
    }
    
    # Lag features from latest data
    for h in [1, 7, 14, 28, 30]:
        features[f'lag_{h}'] = latest.get(f'lag_{h}', 0)
        features[f'rolling_mean_{h}'] = latest.get(f'rolling_mean_{h}', 0)
        features[f'rolling_std_{h}'] = latest.get(f'rolling_std_{h}', 0)
        features[f'rolling_min_{h}'] = latest.get(f'rolling_min_{h}', 0)
        features[f'rolling_max_{h}'] = latest.get(f'rolling_max_{h}', 0)
    
    features['expanding_mean'] = latest.get('expanding_mean', 0)
    features['expanding_std'] = latest.get('expanding_std', 0)
    features['diff_1'] = latest.get('diff_1', 0)
    features['diff_7'] = latest.get('diff_7', 0)
    
    # Other features from latest
    for col in ['active_buyers', 'rainfall_mm', 'is_holiday']:
        features[col] = latest.get(col, 0)
    
    # Create DataFrame with correct column order
    X = pd.DataFrame([features])[_feature_cols].fillna(0)
    
    # Predict for each horizon
    predictions = {}
    for h in request.horizons:
        if f'{h}d' not in _models:
            continue
        X_scaled = _scalers[f'{h}d'].transform(X)
        pred = _models[f'{h}d'].predict(X_scaled)[0]
        predictions[f'{h}d'] = max(0, float(pred))
    
    return DemandForecastResponse(
        commodity=request.commodity,
        market=request.market,
        district=request.district,
        state=request.state,
        variety=request.variety,
        grade=request.grade,
        forecast_date=request.forecast_date,
        predictions=predictions
    )


@router.get("/history", response_model=DemandForecastHistoryResponse)
async def get_demand_history(
    commodity: str = Query(..., min_length=1),
    market: str = Query(..., min_length=1),
    days: int = Query(default=30, ge=1, le=365)
):
    """Get historical demand data for a commodity/market."""
    load_models()
    
    mask = (_df_hist['commodity'] == commodity) & (_df_hist['market'] == market)
    group_data = _df_hist[mask].sort_values('date').tail(days)
    
    if len(group_data) == 0:
        raise HTTPException(
            status_code=404,
            detail=f"No historical data found for {commodity} at {market}"
        )
    
    history = []
    for _, row in group_data.iterrows():
        history.append({
            'date': row['date'].strftime('%Y-%m-%d'),
            'requested_qty_kg': float(row.get('requested_qty_kg', 0)) if pd.notna(row.get('requested_qty_kg', 0)) else 0.0,
            'fulfilled_qty_kg': float(row.get('fulfilled_qty_kg', 0)) if pd.notna(row.get('fulfilled_qty_kg', 0)) else 0.0,
            'active_buyers': int(row.get('active_buyers', 0)) if pd.notna(row.get('active_buyers', 0)) else 0,
            'min_price': float(row.get('min_price', 0)) if pd.notna(row.get('min_price', 0)) else 0.0,
            'max_price': float(row.get('max_price', 0)) if pd.notna(row.get('max_price', 0)) else 0.0,
            'modal_price': float(row.get('modal_price', 0)) if pd.notna(row.get('modal_price', 0)) else 0.0,
            'rainfall_mm': float(row.get('rainfall_mm', 0)) if pd.notna(row.get('rainfall_mm', 0)) else 0.0,
            'is_holiday': int(row.get('is_holiday', 0)) if pd.notna(row.get('is_holiday', 0)) else 0
        })
    
    return DemandForecastHistoryResponse(
        commodity=commodity,
        market=market,
        history=history
    )


@router.get("/commodities")
async def get_available_commodities():
    """Get list of available commodities in the model."""
    load_models()
    return {"commodities": _encoders['commodity'].classes_.tolist()}


@router.get("/markets")
async def get_available_markets(commodity: Optional[str] = None):
    """Get list of available markets, optionally filtered by commodity."""
    load_models()
    
    if commodity:
        mask = _df_hist['commodity'] == commodity
        markets = _df_hist[mask]['market'].unique().tolist()
    else:
        markets = _df_hist['market'].unique().tolist()
    
    return {"markets": markets}


@router.get("/model-info")
async def get_model_info():
    """Get information about the trained models."""
    load_models()
    
    try:
        results = joblib.load(MODEL_DIR / 'results_summary.pkl')
    except:
        results = {}
    
    return {
        "model_version": "1.0.0",
        "horizons": ["1d", "7d", "14d", "30d"],
        "features_count": len(_feature_cols),
        "commodities_count": len(_encoders['commodity'].classes_),
        "markets_count": len(_encoders['market'].classes_),
        "training_metrics": results,
        "feature_columns": _feature_cols
    }
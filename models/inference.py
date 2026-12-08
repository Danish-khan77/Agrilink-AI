import joblib
import pandas as pd
import numpy as np
from pathlib import Path

MODEL_DIR = Path(__file__).parent

# Load models and artifacts
models = {}
scalers = {}
for h in [1, 7, 14, 30]:
    models[f'{h}d'] = joblib.load(MODEL_DIR / f'demand_model_{h}d.pkl')
    scalers[f'{h}d'] = joblib.load(MODEL_DIR / f'scaler_{h}d.pkl')

le_commodity = joblib.load(MODEL_DIR / 'le_commodity.pkl')
le_market = joblib.load(MODEL_DIR / 'le_market.pkl')
le_district = joblib.load(MODEL_DIR / 'le_district.pkl')
le_state = joblib.load(MODEL_DIR / 'le_state.pkl')
le_variety = joblib.load(MODEL_DIR / 'le_variety.pkl')
le_grade = joblib.load(MODEL_DIR / 'le_grade.pkl')
feature_cols = joblib.load(MODEL_DIR / 'feature_cols.pkl')

# Load historical data for lag features
df_hist = pd.read_parquet(MODEL_DIR / 'historical_data.parquet')
df_hist['date'] = pd.to_datetime(df_hist['date'])

def encode_safe(encoder, value, default=0):
    """Safely encode a value, returning default if not seen during training."""
    try:
        return encoder.transform([value])[0]
    except ValueError:
        return default

def predict_demand(commodity: str, market: str, district: str, state: str,
                   variety: str, grade: str, current_date: str,
                   horizons=[1, 7, 14, 30]) -> dict:
    """Predict demand for given parameters at different horizons."""
    mask = (df_hist['commodity'] == commodity) & (df_hist['market'] == market)
    group_data = df_hist[mask].sort_values('date')
    
    if len(group_data) == 0:
        return {f'{h}d': None for h in horizons}
    
    latest = group_data.iloc[-1]
    current_date = pd.to_datetime(current_date)
    
    features = {
        'commodity_encoded': encode_safe(le_commodity, commodity),
        'market_encoded': encode_safe(le_market, market),
        'district_encoded': encode_safe(le_district, district),
        'state_encoded': encode_safe(le_state, state),
        'variety_encoded': encode_safe(le_variety, variety),
        'grade_encoded': encode_safe(le_grade, grade),
        'year': current_date.year,
        'month': current_date.month,
        'day': current_date.day,
        'day_of_week': current_date.dayofweek,
        'day_of_year': current_date.dayofyear,
        'week_of_year': current_date.isocalendar().week,
        'quarter': current_date.quarter,
        'is_month_start': int(current_date.is_month_start),
        'is_month_end': int(current_date.is_month_end),
        'is_quarter_start': int(current_date.is_quarter_start),
        'is_quarter_end': int(current_date.is_quarter_end),
    }
    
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
    
    for col in ['active_buyers', 'rainfall_mm', 'is_holiday']:
        features[col] = latest.get(col, 0)
    
    X = pd.DataFrame([features])[feature_cols].fillna(0).astype('float32')
    
    predictions = {}
    for h in horizons:
        X_scaled = scalers[f'{h}d'].transform(X)
        pred = models[f'{h}d'].predict(X_scaled)[0]
        predictions[f'{h}d'] = max(0, float(pred))
    
    return predictions

if __name__ == "__main__":
    # Test prediction
    test_pred = predict_demand(
        commodity='Gram',
        market='Agar Malwa  Mandi 1',
        district='Agar Malwa',
        state='Madhya Pradesh',
        variety='Desi',
        grade='Grade C',
        current_date='2020-04-26'
    )
    print("Test prediction:", test_pred)
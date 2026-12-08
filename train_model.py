import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.preprocessing import StandardScaler, LabelEncoder
import lightgbm as lgb
import joblib
import warnings
import gc
import os
import glob

warnings.filterwarnings('ignore')
pd.set_option('display.max_columns', None)
pd.set_option('display.width', 1000)

print("Libraries loaded successfully")

# Read parquet files in chunks, process each, save processed version
print("Processing parquet files in chunks...")
parquet_files = sorted(glob.glob('data_parquet/chunk_*.parquet'))
print(f"Total files: {len(parquet_files)}")

os.makedirs('processed_parquet', exist_ok=True)

# First pass: encode categorical variables globally
print("First pass: collecting unique categories...")
all_commodities = set()
all_markets = set()
all_districts = set()
all_states = set()
all_varieties = set()
all_grades = set()

for f in parquet_files:
    df = pd.read_parquet(f, columns=['commodity', 'market', 'district', 'state', 'variety', 'grade'])
    all_commodities.update(df['commodity'].dropna().unique())
    all_markets.update(df['market'].dropna().unique())
    all_districts.update(df['district'].dropna().unique())
    all_states.update(df['state'].dropna().unique())
    all_varieties.update(df['variety'].dropna().unique())
    all_grades.update(df['grade'].dropna().unique())
    del df
    gc.collect()

# Create global label encoders
le_commodity = LabelEncoder().fit(sorted([str(x) for x in all_commodities]))
le_market = LabelEncoder().fit(sorted([str(x) for x in all_markets]))
le_district = LabelEncoder().fit(sorted([str(x) for x in all_districts]))
le_state = LabelEncoder().fit(sorted([str(x) for x in all_states]))
le_variety = LabelEncoder().fit(sorted([str(x) for x in all_varieties]))
le_grade = LabelEncoder().fit(sorted([str(x) for x in all_grades]))

print(f"Commodities: {len(le_commodity.classes_)}")
print(f"Markets: {len(le_market.classes_)}")

# Second pass: process each chunk and save
horizons = [1, 7, 14, 30]

for idx, f in enumerate(parquet_files):
    print(f"Processing chunk {idx+1}/{len(parquet_files)}: {f}")
    df = pd.read_parquet(f)
    
    # Convert date
    df['date'] = pd.to_datetime(df['date'])
    df = df.sort_values(['commodity', 'market', 'date']).reset_index(drop=True)
    
    # Fill missing requested_qty_kg with estimated values
    df['target'] = df['requested_qty_kg'].fillna(df['requested_qty_kg_estimated'])
    
    # Time features
    df['year'] = df['date'].dt.year
    df['month'] = df['date'].dt.month
    df['day'] = df['date'].dt.day
    df['day_of_week'] = df['date'].dt.dayofweek
    df['day_of_year'] = df['date'].dt.dayofyear
    df['week_of_year'] = df['date'].dt.isocalendar().week
    df['quarter'] = df['date'].dt.quarter
    df['is_month_start'] = df['date'].dt.is_month_start.astype('int8')
    df['is_month_end'] = df['date'].dt.is_month_end.astype('int8')
    df['is_quarter_start'] = df['date'].dt.is_quarter_start.astype('int8')
    df['is_quarter_end'] = df['date'].dt.is_quarter_end.astype('int8')
    
    # Encode categoricals using global encoders (handle NaN)
    for col, encoder in [('commodity', le_commodity), ('market', le_market), 
                          ('district', le_district), ('state', le_state),
                          ('variety', le_variety), ('grade', le_grade)]:
        df[col + '_encoded'] = df[col].astype(str).replace('nan', 'Unknown').map(
            {v: i for i, v in enumerate(encoder.classes_)}
        ).fillna(0).astype('int32')
    
    # Create lag features per group (using the precomputed ones from CSV as base, but recompute per group)
    for h in horizons:
        df[f'lag_{h}'] = df.groupby(['commodity', 'market'], observed=True)['target'].shift(h).astype('float32')
        df[f'rolling_mean_{h}'] = df.groupby(['commodity', 'market'], observed=True)['target'].transform(
            lambda x: x.rolling(h, min_periods=1).mean().shift(1)
        ).astype('float32')
        df[f'rolling_std_{h}'] = df.groupby(['commodity', 'market'], observed=True)['target'].transform(
            lambda x: x.rolling(h, min_periods=1).std().shift(1)
        ).astype('float32')
        df[f'rolling_min_{h}'] = df.groupby(['commodity', 'market'], observed=True)['target'].transform(
            lambda x: x.rolling(h, min_periods=1).min().shift(1)
        ).astype('float32')
        df[f'rolling_max_{h}'] = df.groupby(['commodity', 'market'], observed=True)['target'].transform(
            lambda x: x.rolling(h, min_periods=1).max().shift(1)
        ).astype('float32')
    
    # Expanding features
    df['expanding_mean'] = df.groupby(['commodity', 'market'], observed=True)['target'].transform(
        lambda x: x.expanding().mean().shift(1)
    ).astype('float32')
    df['expanding_std'] = df.groupby(['commodity', 'market'], observed=True)['target'].transform(
        lambda x: x.expanding().std().shift(1)
    ).astype('float32')
    
    # Difference features
    df['diff_1'] = df.groupby(['commodity', 'market'], observed=True)['target'].diff(1).astype('float32')
    df['diff_7'] = df.groupby(['commodity', 'market'], observed=True)['target'].diff(7).astype('float32')
    
    # Create target variables for different forecast horizons
    for h in horizons:
        df[f'target_{h}d'] = df.groupby(['commodity', 'market'], observed=True, sort=False)['target'].shift(-h).astype('float32')
    
    # Keep only rows where ALL targets are valid
    target_cols = [f'target_{h}d' for h in horizons]
    valid_mask = df[target_cols].notna().all(axis=1)
    df = df.loc[valid_mask].copy()
    
    # Drop unneeded columns
    drop_cols = ['date', 'district', 'market', 'commodity', 'state', 'variety', 'grade', 
                 'arrival_unit', 'price_unit', 'requested_qty_kg', 'ordered_qty_kg', 
                 'fulfilled_qty_kg', 'arrival_qty', 'min_price', 'max_price', 'modal_price',
                 'requested_qty_kg_estimated', 'demand_was_missing', 'target'] + target_cols
    # Actually keep target_cols for now
    df.to_parquet(f'processed_parquet/processed_chunk_{idx}.parquet', index=False)
    
    del df
    gc.collect()

print("All chunks processed and saved!")
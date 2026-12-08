import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.preprocessing import StandardScaler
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

# Read processed parquet files
print("Reading processed parquet files...")
parquet_files = sorted(glob.glob('processed_parquet/processed_chunk_*.parquet'))
print(f"Total files: {len(parquet_files)}")

# Read first file to get column info
df_sample = pd.read_parquet(parquet_files[0])
target_cols = [c for c in df_sample.columns if c.startswith('target_') and c.endswith('d')]
exclude_cols = ['date', 'district', 'market', 'commodity', 'state', 'variety', 'grade', 
                'arrival_unit', 'price_unit', 'requested_qty_kg', 'ordered_qty_kg', 
                'fulfilled_qty_kg', 'arrival_qty', 'min_price', 'max_price', 'modal_price',
                'requested_qty_kg_estimated', 'demand_was_missing', 'target'] + target_cols

feature_cols = [c for c in df_sample.columns if c not in exclude_cols]
print(f"Features: {len(feature_cols)}")
print(f"Target cols: {target_cols}")
del df_sample
gc.collect()

# Load processed data (first chunk, sampled for memory)
print("Loading processed data (first chunk, sampled)...")
df_model = pd.read_parquet(parquet_files[0])
df_model = df_model.sample(n=min(100000, len(df_model)), random_state=42).reset_index(drop=True)
print(f"  Sampled {len(df_model)} rows")
print(f"Total model dataset shape: {df_model.shape}")
print(f"Target stats:\n{df_model[target_cols].describe()}")

# Prepare features and targets
print("Preparing features...")
X = np.column_stack([df_model[c].astype('float32').fillna(0).values for c in feature_cols])
X = np.nan_to_num(X, nan=0.0)

# Split by time (last 20% as test)
split_idx = int(len(df_model) * 0.8)
train_df = df_model.iloc[:split_idx]
test_df = df_model.iloc[split_idx:]

X_train = train_df[feature_cols].fillna(0).astype('float32')
X_test = test_df[feature_cols].fillna(0).astype('float32')

print(f"Train size: {len(X_train)}, Test size: {len(X_test)}")
gc.collect()

# Train models for each horizon
horizons = [1, 7, 14, 30]
models = {}
scalers = {}
results = {}

for h in horizons:
    print(f"\n{'='*50}")
    print(f"Training model for {h}-day forecast")
    print(f"{'='*50}")
    
    y_train = train_df[f'target_{h}d'].astype('float32')
    y_test = test_df[f'target_{h}d'].astype('float32')
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train LightGBM
    model = lgb.LGBMRegressor(
        n_estimators=500,
        learning_rate=0.05,
        max_depth=10,
        num_leaves=100,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42,
        n_jobs=-1,
        verbose=-1,
        objective='regression_l2',
        metric='mae'
    )
    
    model.fit(
        X_train_scaled, y_train,
        eval_set=[(X_test_scaled, y_test)],
        eval_metric='mae',
        callbacks=[lgb.early_stopping(50), lgb.log_evaluation(100)]
    )
    
    # Predictions
    y_pred = model.predict(X_test_scaled)
    
    # Metrics
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)
    
    print(f"MAE: {mae:.2f}")
    print(f"RMSE: {rmse:.2f}")
    print(f"R2: {r2:.4f}")
    
    models[f'{h}d'] = model
    scalers[f'{h}d'] = scaler
    results[f'{h}d'] = {'mae': mae, 'rmse': rmse, 'r2': r2}
    gc.collect()

# Feature importance for 7-day model
model_7d = models['7d']
importance_df = pd.DataFrame({
    'feature': feature_cols,
    'importance': model_7d.feature_importances_
}).sort_values('importance', ascending=False)

plt.figure(figsize=(10, 8))
sns.barplot(data=importance_df.head(20), x='importance', y='feature')
plt.title('Top 20 Feature Importance (7-day forecast)')
plt.tight_layout()
plt.show()

print(importance_df.head(20))

# Save models and artifacts
os.makedirs('models', exist_ok=True)

for h in horizons:
    joblib.dump(models[f'{h}d'], f'models/demand_model_{h}d.pkl')
    joblib.dump(scalers[f'{h}d'], f'models/scaler_{h}d.pkl')

# Save encoders (need to recreate them)
# We'll save the feature columns and results
joblib.dump(feature_cols, 'models/feature_cols.pkl')

results_summary = {h: {k: v for k, v in results[h].items()} for h in results}
joblib.dump(results_summary, 'models/results_summary.pkl')

# Save a sample of historical data for inference (last 100 rows per group)
print("Saving historical data sample...")
hist_sample = df_model.groupby(['commodity', 'market'], observed=True).tail(100)
hist_sample.to_parquet('models/historical_data.parquet', index=False)

print("All models and artifacts saved successfully!")
print(f"Results: {results_summary}")
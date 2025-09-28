from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import numpy as np
from prophet import Prophet
from datetime import datetime, timedelta
import os

app = Flask(__name__)
CORS(app)

# Global variable to store the trained model
model = None
df = None

def load_data_and_train_model():
    """Load data and train the Prophet model"""
    global model, df
    
    try:
        # Load the dataset
        df = pd.read_csv('data/tourist_footfall_daily_3years.csv')
        
        # Prepare data for Prophet
        df.rename(columns={'date': 'ds', 'tourists': 'y'}, inplace=True)
        df['ds'] = pd.to_datetime(df['ds'])
        df.sort_values('ds', inplace=True)
        
        # Train the model
        model = Prophet(yearly_seasonality=True, weekly_seasonality=True, daily_seasonality=False)
        model.add_country_holidays(country_name='IN')
        model.fit(df)
        
        print("Model trained successfully!")
        return True
    except Exception as e:
        print(f"Error training model: {e}")
        return False

@app.route('/api/prediction/current', methods=['GET'])
def get_current_prediction():
    """Get prediction for today"""
    if model is None:
        return jsonify({'error': 'Model not trained'}), 500
    
    try:
        today_date = datetime.now().date()
        future_today = pd.DataFrame({'ds': [today_date]})
        forecast_today = model.predict(future_today)
        
        predicted_strength = int(forecast_today['yhat'].iloc[0])
        lower_bound = int(forecast_today['yhat_lower'].iloc[0])
        upper_bound = int(forecast_today['yhat_upper'].iloc[0])
        
        # Determine crowd level based on prediction
        if predicted_strength < 5000:
            crowd_level = 'low'
        elif predicted_strength < 8000:
            crowd_level = 'medium'
        else:
            crowd_level = 'high'
        
        return jsonify({
            'date': today_date.isoformat(),
            'predicted_tourists': predicted_strength,
            'lower_bound': lower_bound,
            'upper_bound': upper_bound,
            'crowd_level': crowd_level,
            'confidence': 'high' if (upper_bound - lower_bound) < 2000 else 'medium'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/prediction/forecast', methods=['GET'])
def get_forecast():
    """Get forecast for next 7 days"""
    if model is None:
        return jsonify({'error': 'Model not trained'}), 500
    
    try:
        days = request.args.get('days', 7, type=int)
        start_date = datetime.now().date()
        
        # Create future dates
        future_dates = []
        for i in range(days):
            future_dates.append(start_date + timedelta(days=i))
        
        future_df = pd.DataFrame({'ds': future_dates})
        forecast = model.predict(future_df)
        
        # Convert to list of dictionaries
        forecast_data = []
        for i in range(len(forecast)):
            predicted = int(forecast['yhat'].iloc[i])
            lower = int(forecast['yhat_lower'].iloc[i])
            upper = int(forecast['yhat_upper'].iloc[i])
            
            # Determine crowd level
            if predicted < 5000:
                crowd_level = 'low'
            elif predicted < 8000:
                crowd_level = 'medium'
            else:
                crowd_level = 'high'
            
            forecast_data.append({
                'date': future_dates[i].isoformat(),
                'predicted_tourists': predicted,
                'lower_bound': lower,
                'upper_bound': upper,
                'crowd_level': crowd_level
            })
        
        return jsonify({
            'forecast': forecast_data,
            'generated_at': datetime.now().isoformat()
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/prediction/historical', methods=['GET'])
def get_historical_data():
    """Get historical data for visualization"""
    if df is None:
        return jsonify({'error': 'Data not loaded'}), 500
    
    try:
        # Get last 30 days of data
        recent_data = df.tail(30)
        
        historical_data = []
        for _, row in recent_data.iterrows():
            historical_data.append({
                'date': row['ds'].strftime('%Y-%m-%d'),
                'tourists': int(row['y']),
                'is_festival': bool(row['is_festival']),
                'weather_temp_avg': float(row['weather_temp_avg']),
                'weather_rainfall_mm': float(row['weather_rainfall_mm'])
            })
        
        return jsonify({
            'historical_data': historical_data,
            'period': 'last_30_days'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/prediction/trends', methods=['GET'])
def get_trends():
    """Get trend analysis"""
    if df is None:
        return jsonify({'error': 'Data not loaded'}), 500
    
    try:
        # Calculate weekly averages
        df['week'] = df['ds'].dt.isocalendar().week
        weekly_avg = df.groupby('week')['y'].mean().tail(4).tolist()
        
        # Calculate monthly averages
        df['month'] = df['ds'].dt.month
        monthly_avg = df.groupby('month')['y'].mean().tail(3).tolist()
        
        # Calculate trend direction
        recent_avg = df['y'].tail(7).mean()
        previous_avg = df['y'].tail(14).head(7).mean()
        trend_direction = 'increasing' if recent_avg > previous_avg else 'decreasing'
        trend_percentage = abs((recent_avg - previous_avg) / previous_avg * 100)
        
        return jsonify({
            'weekly_averages': weekly_avg,
            'monthly_averages': monthly_avg,
            'trend_direction': trend_direction,
            'trend_percentage': round(trend_percentage, 2),
            'recent_average': round(recent_avg, 0)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'data_loaded': df is not None,
        'timestamp': datetime.now().isoformat()
    })

if __name__ == '__main__':
    print("Loading data and training model...")
    if load_data_and_train_model():
        print("Starting Flask server...")
        app.run(debug=True, host='0.0.0.0', port=5000)
    else:
        print("Failed to load data or train model. Exiting.")

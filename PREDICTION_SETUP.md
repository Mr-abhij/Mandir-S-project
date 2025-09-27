# Tourist Prediction Integration Setup

This document explains how to set up and use the AI-powered tourist prediction system in the Mandir Sarathi application.

## Overview

The prediction system uses machine learning (Prophet) to predict tourist footfall based on 3 years of historical data. It provides:

- **Current Day Prediction**: Expected tourist count for today
- **7-Day Forecast**: Predictions for the next week
- **Trend Analysis**: Historical patterns and trend insights
- **Smart Recommendations**: AI-powered suggestions for optimal visit times

## Setup Instructions

### 1. Start the Prediction API

The prediction system requires a Python Flask API to be running. Follow these steps:

#### Option A: Using the Batch Script (Windows)
```bash
# Double-click the file or run in command prompt
start_prediction_api.bat
```

#### Option B: Manual Setup
```bash
# Install Python dependencies
pip install -r requirements.txt

# Start the Flask server
python prediction_api.py
```

The API will be available at `http://localhost:5000`

### 2. Start the React Application

In a separate terminal, start the React application:

```bash
npm start
# or
yarn start
```

### 3. Access the Crowd Status Page

Navigate to the Crowd Status page in your application to see the prediction data integrated with live crowd information.

## API Endpoints

The prediction API provides the following endpoints:

- `GET /api/prediction/current` - Get prediction for today
- `GET /api/prediction/forecast?days=7` - Get forecast for next N days
- `GET /api/prediction/historical` - Get historical data for visualization
- `GET /api/prediction/trends` - Get trend analysis
- `GET /api/health` - Health check endpoint

## Features

### 1. AI-Powered Crowd Prediction
- Shows expected tourist count for today
- Displays confidence range (lower and upper bounds)
- Categorizes crowd level (low/medium/high)
- Based on Prophet machine learning model

### 2. 7-Day Forecast
- Predictions for the next week
- Daily breakdown with confidence intervals
- Crowd level indicators for each day

### 3. Trend Analysis
- Recent trend direction (increasing/decreasing)
- Trend percentage change
- Weekly pattern analysis
- Historical averages

### 4. Smart Recommendations
- AI-powered suggestions based on predictions
- Optimal visit time recommendations
- Crowd level warnings and suggestions

## Data Sources

The prediction model is trained on:
- **3 years of daily tourist data** (2022-2024)
- **Weather data** (temperature, rainfall)
- **Festival indicators** (Indian holidays)
- **Special events** (special event flags)
- **Day of week patterns**

## Troubleshooting

### API Not Available
If you see "Prediction data unavailable":
1. Ensure the Python API is running on port 5000
2. Check that all dependencies are installed
3. Verify the CSV data file is present
4. Check the console for error messages

### Model Training Issues
If the model fails to train:
1. Ensure `tourist_footfall_daily_3years.csv` is in the project root
2. Check that the CSV has the required columns
3. Verify Python dependencies are correctly installed

### CORS Issues
If you encounter CORS errors:
1. Ensure the Flask API is running
2. Check that CORS is enabled in the Flask app
3. Verify the API URL in the React app

## Performance Notes

- The model is trained once when the API starts
- Predictions are cached and refreshed every 5 minutes
- Historical data is loaded once at startup
- The API uses Prophet for time series forecasting

## Customization

You can customize the prediction system by:

1. **Modifying the model parameters** in `prediction_api.py`
2. **Adjusting crowd level thresholds** in the API
3. **Adding new features** to the Prophet model
4. **Customizing the UI** in the React components

## Support

For issues or questions:
1. Check the console logs for error messages
2. Verify all dependencies are installed
3. Ensure the data file is present and properly formatted
4. Check the API health endpoint: `http://localhost:5000/api/health`

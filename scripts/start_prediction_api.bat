@echo off
echo Starting Prediction API Server...
echo.
echo Installing Python dependencies...
pip install -r utils/requirements_crowd.txt
echo.
echo Starting Flask server on http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
cd /d "%~dp0.."
python prediction_api.py

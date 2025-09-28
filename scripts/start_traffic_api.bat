@echo off
echo Starting Traffic & Mobility Management API...
echo.
echo This will start the Traffic API on port 5002
echo Press Ctrl+C to stop the server
echo.
cd /d "%~dp0.."
python backend/traffic_api.py
pause

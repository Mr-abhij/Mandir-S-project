@echo off
echo Starting Emergency & Safety Management API...
echo.
echo This will start the Emergency API on port 5003
echo Press Ctrl+C to stop the server
echo.
cd /d "%~dp0.."
python backend/emergency_api.py
pause

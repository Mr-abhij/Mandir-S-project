@echo off
echo Installing Python dependencies for crowd detection...
cd /d "%~dp0.."
pip install -r utils/requirements_crowd.txt

echo.
echo Starting Crowd Detection API...
echo Video files are located in the videos/ folder.
echo.
echo Video files available:
echo - videos/MOT20-08-raw.webm (Main Gate)
echo - videos/MOT17-03-raw.webm (Rear Gate)  
echo - videos/MOT17-08-FRCNN-raw.webm (Hall)
echo - videos/4k video Crowd waiting to get into queue evening shot tear temple Free Video Stock Footage.mp4 (Entrance)
echo.

python crowd_api.py

pause

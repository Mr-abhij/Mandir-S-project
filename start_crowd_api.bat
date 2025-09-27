@echo off
echo Installing Python dependencies for crowd detection...
pip install -r requirements_crowd.txt

echo.
echo Starting Crowd Detection API...
echo Make sure the video files are in the same directory as this script.
echo.
echo Video files expected:
echo - MOT20-08-raw.webm (Main Gate)
echo - MOT17-03-raw.webm (Rear Gate)  
echo - MOT17-08-FRCNN-raw.webm (Hall)
echo - 4k video Crowd waiting to get into queue evening shot tear temple Free Video Stock Footage.mp4 (Entrance)
echo.

python crowd_api.py

pause

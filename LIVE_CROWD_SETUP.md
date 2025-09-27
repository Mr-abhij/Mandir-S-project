# Live Crowd Status System Setup Guide

## Overview
This system uses OpenCV and YOLO to analyze CCTV footage from 4 temple locations and provide real-time crowd detection data to the React frontend.

## Video Files Mapping
- **MOT20-08-raw.webm** → Main Gate
- **MOT17-03-raw.webm** → Rear Gate  
- **MOT17-08-FRCNN-raw.webm** → Main Hall
- **4k video Crowd waiting to get into queue evening shot tear temple Free Video Stock Footage.mp4** → Entrance

## Setup Instructions

### 1. Install Python Dependencies
```bash
pip install -r requirements_crowd.txt
```

### 2. Start the Crowd Detection API
```bash
# Option 1: Use the batch file (Windows)
start_crowd_api.bat

# Option 2: Run directly
python crowd_api.py
```

### 3. Start the React Frontend
```bash
npm start
```

## How It Works

### 1. Video Processing
- Each video file is processed in a separate thread
- YOLO model detects people in video frames
- Crowd count is calculated every 10th frame for performance
- Wait time is estimated based on crowd density

### 2. Real-time Data
- API runs on port 5001
- Data updates every 5 seconds in the frontend
- Live connection status is displayed

### 3. Crowd Levels
- **Low**: < 20 people
- **Medium**: 20-50 people  
- **High**: > 50 people

## API Endpoints

### GET /api/crowd-status
Returns crowd data for all locations

### GET /api/crowd-status/{location}
Returns crowd data for specific location

### GET /api/health
Health check endpoint

## Frontend Integration

The CrowdStatus component automatically:
- Fetches live data every 5 seconds
- Shows connection status (WiFi icon)
- Displays real-time crowd counts
- Updates wait time estimates
- Shows occupancy progress bars

## Troubleshooting

### Video Files Not Found
- Ensure all 4 video files are in the Hackathon-Project directory
- Check file names match exactly

### API Connection Issues
- Verify Python API is running on port 5001
- Check console for error messages
- Ensure all dependencies are installed

### YOLO Model Issues
- First run will download YOLO model automatically
- Ensure internet connection for initial setup
- Check system requirements for GPU acceleration

## Performance Notes

- Processing every 10th frame for optimal performance
- YOLO nano model used for speed
- 5-second refresh rate for real-time updates
- Automatic video restart when streams end

## System Requirements

- Python 3.8+
- OpenCV 4.8+
- YOLO Ultralytics
- Flask 2.3+
- React 18+
- Node.js 16+

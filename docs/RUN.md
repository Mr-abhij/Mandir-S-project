# 🚀 How to Run MandirSarthi

## Quick Start Commands

### 1. Install Dependencies
```bash
npm install
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
pip install -r ../utils/requirements_crowd.txt
python init_db.py
```

### 3. Start All Services

**Option 1: Batch Files (Windows)**
```bash
scripts\start_prediction_api.bat
scripts\start_crowd_api.bat
scripts\start_traffic_api.bat
scripts\start_emergency_api.bat
npm run dev
```

**Option 2: Manual Start**
```bash
# Terminal 1: Main API (Port 5000)
cd backend
venv\Scripts\activate
python app.py

# Terminal 2: Crowd Detection (Port 5001)
venv\Scripts\activate
python crowd_api.py

# Terminal 3: Traffic API (Port 5002)
venv\Scripts\activate
python backend/traffic_api.py

# Terminal 4: Emergency API (Port 5003)
venv\Scripts\activate
python backend/emergency_api.py

# Terminal 5: Frontend (Port 5173)
npm run dev
```

### 4. Access Application
- **Frontend**: http://localhost:5173
- **Admin Login**: admin / temple123

## That's it! 🎉

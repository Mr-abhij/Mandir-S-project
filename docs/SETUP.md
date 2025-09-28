# 🛠️ MandirSarthi Setup Guide

**Complete installation and configuration guide for the MandirSarthi Smart Pilgrim Queue Management System**

## 📋 Prerequisites

### **System Requirements**
- **Operating System**: Windows 10/11, macOS 10.15+, or Linux Ubuntu 18.04+
- **RAM**: Minimum 8GB, Recommended 16GB
- **Storage**: Minimum 5GB free space
- **Internet**: Stable broadband connection

### **Software Dependencies**
- **Node.js**: Version 18.0 or higher
- **npm**: Version 8.0 or higher (comes with Node.js)
- **Python**: Version 3.11 or higher
- **Git**: Latest version
- **Code Editor**: VS Code (recommended) or any preferred IDE

---

## 🚀 Installation Steps

### **Step 1: Clone the Repository**

```bash
# Clone the repository
git clone <repository-url>
cd MandirSarthi/Hackathon-Project

# Verify you're in the correct directory
ls -la
# You should see: backend/, src/, package.json, etc.
```

### **Step 2: Frontend Setup**

```bash
# Install Node.js dependencies
npm install

# Verify installation
npm list --depth=0

# Start development server (optional - to test frontend)
npm run dev
```

**Expected Output:**
```
✓ Local:   http://localhost:5173/
✓ Network: use --host to expose
```

### **Step 3: Backend Setup**

#### **3.1 Python Virtual Environment**

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Verify activation (you should see (venv) in terminal)
```

#### **3.2 Install Python Dependencies**

```bash
# Install main requirements
pip install -r requirements.txt

# Install crowd detection requirements
pip install -r ../utils/requirements_crowd.txt

# Verify installation
pip list
```

#### **3.3 Database Setup**

```bash
# Initialize database
python init_db.py

# Verify database creation
ls -la
# You should see: temple_queue.db
```

### **Step 4: API Services Setup**

#### **4.1 Main API (Port 5000)**
```bash
# Test main API
python app.py

# Expected output:
# * Running on http://127.0.0.1:5000
# * Debug mode: on
```

#### **4.2 Crowd Detection API (Port 5001)**
```bash
# Navigate back to root directory
cd ..

# Test crowd detection API
python crowd_api.py

# Expected output:
# 🎥 Crowd Detection API starting...
# 🚀 Server running on http://localhost:5001
```

#### **4.3 Traffic Management API (Port 5002)**
```bash
# Test traffic API
python backend/traffic_api.py

# Expected output:
# 🚗 Traffic & Mobility Management API starting...
# 🚀 Server running on http://localhost:5002
```

#### **4.4 Emergency Safety API (Port 5003)**
```bash
# Test emergency API
python backend/emergency_api.py

# Expected output:
# 🚨 Emergency & Safety Management API starting...
# 🚀 Server running on http://localhost:5003
```

---

## 🔧 Configuration

### **Environment Variables**

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_URL=sqlite:///temple_queue.db
SECRET_KEY=your-secret-key-here

# API Configuration
MAIN_API_PORT=5000
CROWD_API_PORT=5001
TRAFFIC_API_PORT=5002
EMERGENCY_API_PORT=5003

# Frontend Configuration
VITE_API_BASE_URL=http://localhost:5000
VITE_CROWD_API_URL=http://localhost:5001
VITE_TRAFFIC_API_URL=http://localhost:5002
VITE_EMERGENCY_API_URL=http://localhost:5003

# ML Model Configuration
PREDICTION_MODEL_PATH=./models/tourist_prediction.pkl
CROWD_MODEL_PATH=./models/crowd_detection.pkl

# Feature Flags
ENABLE_AI_PREDICTIONS=true
ENABLE_CROWD_DETECTION=true
ENABLE_EMERGENCY_SYSTEM=true
ENABLE_MULTILINGUAL=true
```

### **Database Configuration**

The system uses SQLite by default. For production, you can configure PostgreSQL:

```python
# backend/config.py
import os

class Config:
    # SQLite (Development)
    SQLALCHEMY_DATABASE_URI = 'sqlite:///temple_queue.db'
    
    # PostgreSQL (Production)
    # SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or \
    #     'postgresql://username:password@localhost/temple_queue'
    
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key'
```

---

## 🚀 Running the Complete System

### **Option 1: Manual Start (Recommended for Development)**

Open 5 separate terminals:

**Terminal 1: Main API**
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python app.py
```

**Terminal 2: Crowd Detection API**
```bash
source backend/venv/bin/activate  # or backend\venv\Scripts\activate on Windows
python crowd_api.py
```

**Terminal 3: Traffic Management API**
```bash
source backend/venv/bin/activate
python backend/traffic_api.py
```

**Terminal 4: Emergency Safety API**
```bash
source backend/venv/bin/activate
python backend/emergency_api.py
```

**Terminal 5: Frontend**
```bash
npm run dev
```

### **Option 2: Batch Files (Windows Only)**

```bash
# Start all backend services
scripts\start_prediction_api.bat
scripts\start_crowd_api.bat
scripts\start_traffic_api.bat
scripts\start_emergency_api.bat

# Start frontend in separate terminal
npm run dev
```

### **Option 3: Production Setup (Docker - Future)**

```bash
# Build and run with Docker Compose
docker-compose up --build

# Access application at http://localhost:3000
```

---

## 🧪 Testing the Installation

### **1. Health Check APIs**

Test each API endpoint:

```bash
# Main API
curl http://localhost:5000/health

# Crowd Detection API
curl http://localhost:5001/health

# Traffic Management API
curl http://localhost:5002/health

# Emergency Safety API
curl http://localhost:5003/health
```

Expected response for each:
```json
{
  "status": "healthy",
  "service": "Service Name",
  "timestamp": "2024-01-01T12:00:00"
}
```

### **2. Frontend Access**

1. Open browser and navigate to `http://localhost:5173`
2. You should see the MandirSarthi landing page
3. Test navigation to different sections:
   - Book Token
   - Live Crowd Status
   - AI Predictions
   - Traffic & Mobility
   - Temple Information
   - Accessibility Features
   - Emergency SOS

### **3. Authority Dashboard**

1. Navigate to `http://localhost:5173/authority`
2. Login with demo credentials:
   - **Username**: `admin`
   - **Password**: `temple123`
3. Access authority features:
   - Dashboard analytics
   - Crowd management
   - Emergency & safety control

---

## 🔍 Troubleshooting

### **Common Issues and Solutions**

#### **1. Port Already in Use**
```bash
# Find process using port
netstat -ano | findstr :5000  # Windows
lsof -i :5000                 # macOS/Linux

# Kill process
taskkill /PID <PID> /F        # Windows
kill -9 <PID>                 # macOS/Linux
```

#### **2. Python Virtual Environment Issues**
```bash
# Recreate virtual environment
rm -rf backend/venv
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

#### **3. Node.js Dependencies Issues**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### **4. Database Connection Issues**
```bash
# Reset database
cd backend
rm temple_queue.db
python init_db.py
```

#### **5. CORS Issues**
Ensure Flask-CORS is installed and configured:
```python
from flask_cors import CORS
app = Flask(__name__)
CORS(app)
```

### **Error Codes and Solutions**

| Error Code | Description | Solution |
|------------|-------------|----------|
| EADDRINUSE | Port already in use | Change port or kill existing process |
| ModuleNotFoundError | Python module missing | `pip install <module-name>` |
| ENOENT | File not found | Check file paths and permissions |
| 404 | API endpoint not found | Verify API is running and endpoint exists |
| 500 | Internal server error | Check server logs for detailed error |

---

## 📊 Performance Optimization

### **Development Environment**
- Use `npm run dev` for hot reloading
- Enable Flask debug mode for auto-restart
- Use SQLite for faster development cycles

### **Production Environment**
- Use `npm run build` for optimized frontend
- Configure PostgreSQL for better performance
- Enable API caching and compression
- Use reverse proxy (nginx) for load balancing

### **System Monitoring**
```bash
# Monitor API performance
curl -w "@curl-format.txt" -o /dev/null -s http://localhost:5000/api/tokens

# Monitor system resources
htop  # Linux/macOS
tasklist  # Windows
```

---

## 🔐 Security Configuration

### **API Security**
```python
# Enable HTTPS in production
app.config['SESSION_COOKIE_SECURE'] = True
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'
```

### **Database Security**
- Use environment variables for credentials
- Enable database encryption
- Regular backup schedules
- Access logging and monitoring

### **Frontend Security**
```javascript
// Content Security Policy
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-inline';">
```

---

## 📱 Mobile Development Setup (Future)

### **React Native Setup**
```bash
# Install React Native CLI
npm install -g @react-native-community/cli

# Create mobile app
npx react-native init MandirSarthiMobile

# Link shared components
ln -s ../src/components ./src/components
```

### **Progressive Web App (PWA)**
```bash
# Install PWA dependencies
npm install @vite/plugin-pwa workbox-window

# Configure service worker
# See vite.config.ts for PWA configuration
```

---

## 🌐 Deployment Options

### **1. Local Development**
- Use the manual start method above
- Ideal for development and testing

### **2. Cloud Deployment**

#### **Frontend (Netlify/Vercel)**
```bash
# Build for production
npm run build

# Deploy to Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### **Backend (Heroku/Railway)**
```bash
# Create Procfile
echo "web: python backend/app.py" > Procfile

# Deploy to Heroku
heroku create mandirsarthi-api
git push heroku main
```

### **3. Docker Deployment**
```dockerfile
# Dockerfile
FROM node:18-alpine as frontend
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM python:3.11-slim
WORKDIR /app
COPY backend/requirements.txt .
RUN pip install -r requirements.txt
COPY backend/ .
COPY --from=frontend /app/dist ./static
CMD ["python", "app.py"]
```

---

## 📚 Additional Resources

### **Documentation**
- [React Documentation](https://reactjs.org/docs)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

### **Development Tools**
- **VS Code Extensions**:
  - Python
  - TypeScript and JavaScript Language Features
  - Tailwind CSS IntelliSense
  - ES7+ React/Redux/React-Native snippets

### **Testing Tools**
```bash
# Frontend testing
npm install -D @testing-library/react @testing-library/jest-dom
npm test

# Backend testing
pip install pytest pytest-flask
pytest backend/tests/
```

---

## 🆘 Getting Help

### **Support Channels**
- **Documentation**: This file and PROJECT_STRUCTURE.md
- **Issues**: GitHub Issues page
- **Email**: support@mandirsarthi.com
- **Community**: Discord/Slack (if available)

### **Reporting Bugs**
When reporting issues, please include:
1. Operating system and version
2. Node.js and Python versions
3. Complete error messages
4. Steps to reproduce
5. Expected vs actual behavior

### **Feature Requests**
- Use GitHub Issues with "enhancement" label
- Provide detailed use case description
- Include mockups or examples if applicable

---

## ✅ Setup Verification Checklist

- [ ] Node.js 18+ installed
- [ ] Python 3.11+ installed
- [ ] Repository cloned successfully
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend virtual environment created
- [ ] Python dependencies installed
- [ ] Database initialized
- [ ] All 4 APIs start without errors
- [ ] Frontend loads at http://localhost:5173
- [ ] Can navigate between pages
- [ ] Authority login works with demo credentials
- [ ] All API health checks return "healthy"

**🎉 Congratulations! Your MandirSarthi system is ready to use!**

---

**For additional help, refer to PROJECT_STRUCTURE.md for detailed code organization and architecture information.**

# 🏗️ MandirSarthi Project Structure

**Essential architecture and file organization guide**

## 📁 Root Directory Structure

```
MandirSarthi/Hackathon-Project/
├── 📁 docs/                       # All documentation
│   ├── README.md                  # Main documentation
│   ├── SETUP.md                   # Installation guide
│   ├── PROJECT_STRUCTURE.md       # This file
│   ├── RUN.md                     # Quick start commands
│   └── clear_auth_tokens.html     # Auth testing utility
├── 📁 scripts/                    # Startup scripts
│   ├── start_crowd_api.bat
│   ├── start_emergency_api.bat
│   ├── start_prediction_api.bat
│   └── start_traffic_api.bat
├── 📁 videos/                     # Video files for testing
│   ├── 4k video Crowd waiting...mp4
│   └── MOT17-*.webm files
├── 📁 data/                       # Data files and notebooks
│   ├── tourist_footfall_daily_3years.csv
│   └── touristsprediction.ipynb
├── 📁 models/                     # AI/ML models
│   └── yolov8n.pt
├── 📁 utils/                      # Utilities and requirements
│   ├── test_prediction_api.py
│   └── requirements_crowd.txt
├── 📁 backend/                    # Flask APIs (4 services)
├── 📁 src/                        # React frontend
├── 📄 package.json                # Frontend dependencies
├── 📄 crowd_api.py                # Crowd Detection API (Port 5001)
└── 📄 prediction_api.py           # AI Prediction API
```

## 🖥️ Backend Architecture (4 APIs)

```
backend/
├── 📄 app.py                      # Main API (Port 5000)
├── 📄 traffic_api.py              # Traffic API (Port 5002)
├── 📄 emergency_api.py            # Emergency API (Port 5003)
├── 📄 models.py                   # Database models
├── 📄 config.py                   # Configuration
├── 📄 temple_queue.db             # SQLite database
├── 📁 routes/                     # API endpoints
│   ├── 📄 token_routes.py         # Token management
│   ├── 📄 admin_routes.py         # Admin functions
│   └── 📄 dashboard_routes.py     # Analytics
└── 📁 venv/                       # Python environment
```

## 🎨 Frontend Structure

```
src/
├── 📁 components/                 # React components
│   ├── 📁 ui/                     # Reusable UI (shadcn/ui)
│   ├── 📁 pilgrim/                # Pilgrim features
│   ├── 📁 authority/              # Authority dashboard
│   ├── 📁 traffic/                # Traffic management
│   ├── 📁 accessibility/          # Accessibility tools
│   ├── 📁 emergency/              # Emergency & safety
│   └── 📁 layout/                 # Navigation & layout
├── 📁 pages/                      # Route pages
├── 📁 lib/                        # Utilities & API clients
│   ├── 📄 api.ts                  # API client
│   ├── 📄 i18n.ts                 # 5 languages support
│   └── 📄 utils.ts                # Helper functions
└── 📄 App.tsx                     # Main app with routing
```

## 🔑 Key Components

### Backend APIs
| API | Port | Purpose |
| Main API | 5000 | Token booking, user auth, dashboard |
| Crowd Detection | 5001 | AI crowd analysis, computer vision |
| Traffic Management | 5002 | Parking, shuttles, traffic flow |
| Emergency Safety | 5003 | Panic detection, barricades, SOS |

### Frontend Pages
| Page | Route | Purpose |
| Landing | `/` | Public homepage |
| Book Token | `/book-token` | Token booking system |
| Live Crowd | `/crowd-status` | Real-time monitoring |
| Traffic | `/traffic` | Parking & mobility |
| Temple Info | `/pilgrim-info` | Multilingual info (5 languages) |
| Accessibility | `/accessibility` | Accessibility tools |
| Emergency SOS | `/emergency-sos` | Panic button for pilgrims |
| Authority Dashboard | `/authority/dashboard` | Admin control center |
| Emergency Control | `/authority/emergency-safety` | Emergency management |

### Key Features
| Feature | Implementation |
| AI Crowd Prediction | `prediction_api.py` + ML models |
| Real-time Panic Detection | `emergency_api.py` + AI analysis |
| Smart Barricades | 5 control points in emergency API |
| Multilingual Support | `i18n.ts` (EN/HI/TE/KN/TA) |
| QR Token System | `models.py` + QR generation |
| Accessibility Tools | Text-to-speech, high contrast |
| Traffic Management | Parking + shuttle coordination |

## 🗄️ Database Structure

```sql
-- Core tables
CREATE TABLE users (id, name, phone, email, created_at);
CREATE TABLE tokens (id, user_id, token_number, slot_time, qr_code, status);
CREATE TABLE crowd_data (id, timestamp, location, crowd_count, density_level);
CREATE TABLE emergency_alerts (id, alert_type, severity, location, status);
```

## 🚀 Quick Start

### Start All Services
```bash
# Backend APIs
start_prediction_api.bat    # AI predictions
start_crowd_api.bat         # Crowd detection
start_traffic_api.bat       # Traffic management
start_emergency_api.bat     # Emergency safety

# Frontend
npm run dev                 # React app (Port 5173)
```

## 🌐 Key API Endpoints

### Main API (Port 5000)
- `POST /api/tokens/book` - Book darshan token
- `GET /api/dashboard/stats` - Real-time statistics
- `POST /api/auth/login` - Admin authentication

### Crowd Detection API (Port 5001)
- `GET /api/crowd/status` - Current crowd levels
- `POST /api/crowd/analyze` - Analyze crowd image

### Traffic API (Port 5002)
- `GET /api/parking/lots` - Parking availability
- `GET /api/shuttles/routes` - Shuttle tracking

### Emergency API (Port 5003)
- `POST /api/emergency/panic-alert` - Trigger SOS alert
- `GET /api/emergency/barricades` - Smart barricade status
- `POST /api/emergency/deploy-team` - Deploy response team

## 🎯 System Capabilities

### ✅ **100% Hackathon Compliance**
1. **AI/ML Crowd Prediction** - Historical data + weather analysis
2. **Smart Queue & Ticketing** - QR tokens + virtual queues
3. **IoT & Surveillance** - Real-time crowd monitoring
4. **Emergency & Safety** - Panic detection + smart barricades
5. **Traffic & Mobility** - Parking + shuttle coordination
6. **Pilgrim Engagement** - 5-language multilingual platform
7. **Accessibility Features** - Complete accessibility support

### 🚨 **Emergency Features**
- Real-time panic detection with AI analysis
- Smart barricade management (5 control points)
- SOS panic button with GPS location sharing
- Emergency response team coordination
- Evacuation route optimization

### 🌐 **Multilingual Support**
- English, Hindi, Telugu, Kannada, Tamil
- Complete UI translation with native scripts
- Cultural sensitivity and religious respect

---

**MandirSarthi - Complete Smart Pilgrim Management System**
*Production-ready solution for temple towns across India*
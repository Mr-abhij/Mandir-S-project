# 🏗️ MandirSarthi Project Structure

Complete overview of the project architecture, file organization, and component structure.

## 📁 Root Directory Structure

```
MandirSarthi/Hackathon-Project/
├── 📁 backend/                 # Flask APIs and services
├── 📁 data/                    # Data files and ML models
├── 📁 docs/                    # Documentation files
├── 📁 models/                  # AI/ML model files
├── 📁 public/                  # Static assets
├── 📁 scripts/                 # Startup and utility scripts
├── 📁 src/                     # React frontend source
├── 📁 utils/                   # Utility files and requirements
├── 📁 videos/                  # Video assets for testing
├── 📄 package.json             # Node.js dependencies
├── 📄 tsconfig.json            # TypeScript configuration
├── 📄 vite.config.ts           # Vite build configuration
├── 📄 tailwind.config.js       # Tailwind CSS configuration
├── 📄 README.md                # Main project documentation
├── 📄 SETUP.md                 # Setup instructions
├── 📄 PROJECT_STRUCTURE.md     # This file
└── 📄 FEATURES_IMPLEMENTATION.md # Features documentation
```

## 🖥️ Frontend Structure (`src/`)

### Main Application Files
```
src/
├── 📄 App.tsx                  # Main app component with routing
├── 📄 main.tsx                 # React app entry point
├── 📄 index.css                # Global styles
└── 📄 vite-env.d.ts           # Vite type definitions
```

### Pages (`src/pages/`)
```
pages/
├── 📄 LandingPage.tsx          # Home page
├── 📄 BookTokenPage.tsx        # Token booking interface
├── 📄 MyTokensPage.tsx         # Personal token management
├── 📄 CrowdStatusPage.tsx      # Live crowd monitoring
├── 📄 ForecastPage.tsx         # AI predictions display
├── 📄 AlertsPage.tsx           # System alerts
├── 📄 TrafficPage.tsx          # Traffic & parking info
├── 📄 PilgrimEngagementPage.tsx # Temple information hub
├── 📄 AccessibilityPage.tsx    # Accessibility tools
├── 📄 EmergencySOSPage.tsx     # Emergency SOS interface
├── 📄 AuthorityLoginPage.tsx   # Admin login
├── 📄 AuthorityDashboard.tsx   # Admin dashboard
├── 📄 CrowdManagementPage.tsx  # Crowd control interface
├── 📄 EmergencySafetyPage.tsx  # Emergency control center
├── 📄 LEDBoardPage.tsx         # Public LED display
└── 📄 KioskPage.tsx            # Offline kiosk interface
```

### Components (`src/components/`)

#### Layout Components (`src/components/layout/`)
```
layout/
├── 📄 Navigation.tsx           # Main navigation component
├── 📄 Header.tsx               # Page header
├── 📄 Footer.tsx               # Page footer
└── 📄 Sidebar.tsx              # Admin sidebar
```

#### Feature Components
```
components/
├── 📁 accessibility/           # Accessibility features
│   └── 📄 AccessibilityHub.tsx
├── 📁 admin/                   # Admin dashboard components
│   ├── 📄 AdminDashboard.tsx
│   ├── 📄 CrowdManagement.tsx
│   └── 📄 EmergencySafety.tsx
├── 📁 booking/                 # Token booking components
│   ├── 📄 BookingForm.tsx
│   ├── 📄 TokenDisplay.tsx
│   └── 📄 QRCodeGenerator.tsx
├── 📁 crowd/                   # Crowd monitoring components
│   ├── 📄 CrowdStatus.tsx
│   ├── 📄 LiveFeed.tsx
│   └── 📄 CrowdHeatmap.tsx
├── 📁 emergency/               # Emergency system components
│   ├── 📄 SOSButton.tsx
│   ├── 📄 PanicDetection.tsx
│   └── 📄 EmergencyAlerts.tsx
├── 📁 pilgrim/                 # Pilgrim engagement components
│   ├── 📄 PilgrimEngagementHub.tsx
│   ├── 📄 TempleInfo.tsx
│   └── 📄 LanguageSwitcher.tsx
├── 📁 traffic/                 # Traffic management components
│   ├── 📄 TrafficDashboard.tsx
│   ├── 📄 ParkingStatus.tsx
│   └── 📄 ShuttleTracking.tsx
└── 📁 ui/                      # Reusable UI components
    ├── 📄 button.tsx
    ├── 📄 card.tsx
    ├── 📄 input.tsx
    ├── 📄 badge.tsx
    └── ... (40+ UI components)
```

### Utilities (`src/lib/`)
```
lib/
├── 📄 utils.ts                 # Utility functions
├── 📄 api.ts                   # API client functions
├── 📄 constants.ts             # App constants
└── 📄 i18n.ts                  # Internationalization
```

## 🔧 Backend Structure (`backend/`)

### Main API Files
```
backend/
├── 📄 app.py                   # Main Flask application (Port 5000)
├── 📄 config.py                # Configuration settings
├── 📄 models.py                # Database models
├── 📄 init_db.py              # Database initialization
├── 📄 requirements.txt         # Python dependencies
├── 📄 .env.example            # Environment variables template
└── 📄 README.md               # Backend documentation
```

### Microservices
```
backend/
├── 📄 traffic_api.py          # Traffic Management API (Port 5002)
├── 📄 emergency_api.py        # Emergency Safety API (Port 5003)
├── 📄 crowd_api.py            # Crowd Detection API (Port 5001)
└── 📄 prediction_api.py       # AI Prediction API
```

### Route Modules (`backend/routes/`)
```
routes/
├── 📄 token_routes.py         # Token management endpoints
├── 📄 admin_routes.py         # Authentication endpoints
├── 📄 dashboard_routes.py     # Dashboard & analytics
├── 📄 crowd_routes.py         # Crowd monitoring endpoints
├── 📄 traffic_routes.py       # Traffic management endpoints
└── 📄 emergency_routes.py     # Emergency system endpoints
```

### Utilities (`backend/utils/`)
```
utils/
├── 📄 mock_data.py            # Mock data generators
├── 📄 email_service.py        # Email notification service
├── 📄 qr_generator.py         # QR code generation
└── 📄 validators.py           # Input validation
```

### Database (`backend/instance/`)
```
instance/
├── 📄 pilgrim_queue.db        # SQLite database file
└── 📁 flask_session/          # Session storage
```

## 🤖 AI/ML Components

### Data Files (`data/`)
```
data/
├── 📄 tourist_footfall_daily_3years.csv  # Historical data
├── 📄 touristsprediction.ipynb           # Jupyter notebook
└── 📁 models/                            # Trained ML models
```

### AI Models (`models/`)
```
models/
├── 📄 crowd_detection.py      # YOLO-based crowd detection
├── 📄 prediction_model.py     # Tourist prediction model
├── 📄 panic_detection.py      # Panic behavior analysis
└── 📁 weights/                # Model weight files
```

## 📜 Scripts (`scripts/`)

### Startup Scripts
```
scripts/
├── 📄 start_prediction_api.bat    # Start prediction API
├── 📄 start_crowd_api.bat         # Start crowd detection API
├── 📄 start_traffic_api.bat       # Start traffic management API
├── 📄 start_emergency_api.bat     # Start emergency safety API
└── 📄 start_all_services.bat      # Start all backend services
```

## 📚 Documentation (`docs/`)

```
docs/
├── 📄 README.md                # Complete project documentation
├── 📄 API.md                   # API documentation
├── 📄 DEPLOYMENT.md            # Deployment guide
├── 📄 TESTING.md               # Testing procedures
└── 📄 clear_auth_tokens.html   # Auth testing utility
```

## 🎨 Styling & Assets

### Styling Configuration
```
├── 📄 tailwind.config.js       # Tailwind CSS configuration
├── 📄 postcss.config.js        # PostCSS configuration
└── 📄 src/index.css            # Global styles and Tailwind imports
```

### Static Assets (`public/`)
```
public/
├── 📄 vite.svg                 # Vite logo
├── 📁 images/                  # Image assets
├── 📁 icons/                   # Icon files
└── 📁 videos/                  # Video assets
```

## 🔧 Configuration Files

### TypeScript Configuration
```
├── 📄 tsconfig.json            # Main TypeScript config
├── 📄 tsconfig.app.json        # App-specific TS config
└── 📄 tsconfig.node.json       # Node.js TS config
```

### Build Configuration
```
├── 📄 vite.config.ts           # Vite build configuration
├── 📄 package.json             # Node.js dependencies & scripts
└── 📄 package-lock.json        # Dependency lock file
```

## 🌐 API Architecture

### Service Ports
- **Port 5000**: Main Backend API (Authentication, Tokens, Dashboard)
- **Port 5001**: Crowd Detection API (AI Analysis, CCTV Monitoring)
- **Port 5002**: Traffic Management API (Parking, Shuttles, Traffic)
- **Port 5003**: Emergency Safety API (Panic Detection, SOS, Barricades)
- **Port 8085**: Frontend Development Server

### API Endpoints Structure
```
/api/
├── /auth/                      # Authentication endpoints
├── /tokens/                    # Token management
├── /dashboard/                 # Dashboard data
├── /crowd/                     # Crowd monitoring
├── /traffic/                   # Traffic management
├── /emergency/                 # Emergency systems
└── /public/                    # Public data endpoints
```

## 🗄️ Database Schema

### Main Tables
```sql
-- Users and Authentication
users                   # User accounts
admins                  # Admin accounts
sessions                # Session management

-- Token Management
tokens                  # Darshan tokens
token_history          # Token status history
queue_status           # Real-time queue data

-- Monitoring Data
crowd_data             # Crowd density data
traffic_data           # Traffic monitoring
emergency_logs         # Emergency incidents
analytics_data         # System analytics
```

## 🔄 Data Flow

### Frontend → Backend
1. **User Actions** → React Components
2. **API Calls** → Axios/Fetch requests
3. **Backend Processing** → Flask routes
4. **Database Operations** → SQLAlchemy ORM
5. **Response** → JSON data back to frontend

### AI/ML Pipeline
1. **Data Input** → Camera feeds, sensors
2. **Processing** → Computer vision, ML models
3. **Analysis** → Crowd detection, predictions
4. **Alerts** → Real-time notifications
5. **Storage** → Database logging

## 🚀 Deployment Structure

### Development
- **Frontend**: Vite dev server (Hot reload)
- **Backend**: Flask development server
- **Database**: SQLite file-based
- **Assets**: Local file system

### Production (Recommended)
- **Frontend**: Static build served by Nginx
- **Backend**: Gunicorn WSGI server
- **Database**: PostgreSQL or MySQL
- **Assets**: CDN or cloud storage

## 🔐 Security Architecture

### Authentication Flow
1. **Login** → Credentials validation
2. **Session Creation** → Server-side session
3. **Authorization** → Route protection
4. **Token Validation** → API access control

### Data Protection
- **Input Validation** → All user inputs sanitized
- **SQL Injection Prevention** → SQLAlchemy ORM
- **XSS Protection** → React built-in protection
- **CORS Configuration** → Controlled cross-origin access

---

This structure provides a scalable, maintainable, and feature-rich architecture for the MandirSarthi Smart Pilgrim Queue Management System. Each component is designed to be modular and can be extended or modified independently.

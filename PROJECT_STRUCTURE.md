# 🏛️ Pilgrim Flow Pilot - Project Structure

## 📁 Complete Folder Structure

```
pilgrim-flow-pilot/
│
├── 📁 backend/                    # Flask Backend API
│   ├── 📄 app.py                  # Main Flask application entry point
│   ├── 📄 config.py               # Configuration settings (database, CORS, etc.)
│   ├── 📄 models.py               # SQLAlchemy models (User, Token, Admin)
│   ├── 📄 init_db.py              # Database initialization script
│   ├── 📄 requirements.txt        # Python dependencies
│   ├── 📄 README.md               # Backend documentation
│   ├── 📄 .env.example            # Environment variables template
│   │
│   ├── 📁 routes/                 # API route handlers
│   │   ├── 📄 admin_routes.py    # Admin authentication endpoints
│   │   ├── 📄 dashboard_routes.py # Dashboard & statistics endpoints
│   │   └── 📄 token_routes.py    # Token booking & management endpoints
│   │
│   ├── 📁 utils/                  # Utility functions
│   │   └── 📄 mock_data.py        # Mock data generator for testing
│   │
│   ├── 📁 static/                 # Static files (created after QR update)
│   │   └── 📁 qrs/                # QR code PNG images storage
│   │       ├── 📄 PILGRIM_*.png   # Generated QR code images
│   │       └── ...
│   │
│   ├── 📁 flask_session/          # Session storage (auto-generated)
│   │   └── 📄 [session files]
│   │
│   ├── 📁 venv/                   # Python virtual environment
│   │   ├── 📁 Scripts/            # (Windows) or bin/ (Linux/Mac)
│   │   ├── 📁 Lib/
│   │   └── 📁 Include/
│   │
│   └── 📁 __pycache__/            # Python bytecode cache (auto-generated)
│
├── 📁 src/                        # React Frontend (TypeScript)
│   ├── 📁 components/             # Reusable React components
│   │   └── 📁 ui/                 # UI components (shadcn/ui)
│   │
│   ├── 📁 pages/                  # Page components
│   │   ├── 📁 pilgrim/            # Pilgrim-facing pages
│   │   │   ├── 📄 BookToken.tsx  # Token booking page
│   │   │   ├── 📄 MyTokens.tsx   # View booked tokens
│   │   │   └── 📄 Home.tsx       # Pilgrim home page
│   │   │
│   │   ├── 📁 authority/          # Admin/Authority pages
│   │   │   ├── 📄 Dashboard.tsx  # Admin dashboard
│   │   │   ├── 📄 Login.tsx      # Admin login
│   │   │   └── 📄 QueueManagement.tsx
│   │   │
│   │   ├── 📁 public/             # Public pages
│   │   │   ├── 📄 CrowdStatus.tsx # Live crowd information
│   │   │   └── 📄 Forecast.tsx   # Crowd predictions
│   │   │
│   │   └── 📁 layout/             # Layout components
│   │       └── 📄 RootLayout.tsx # Main layout wrapper
│   │
│   ├── 📁 hooks/                  # Custom React hooks
│   │   └── 📄 use-toast.ts       # Toast notification hook
│   │
│   ├── 📁 lib/                    # Utility libraries
│   │   └── 📄 utils.ts           # Utility functions
│   │
│   ├── 📄 App.tsx                 # Main React app component
│   ├── 📄 main.tsx                # React entry point
│   ├── 📄 index.css               # Global styles
│   └── 📄 globals.css             # Additional global styles
│
├── 📁 public/                     # Public assets
│   ├── 📄 favicon.ico
│   └── 📄 index.html             # HTML template
│
├── 📁 node_modules/               # Node.js dependencies (auto-generated)
│
├── 📄 package.json                # Node.js project configuration
├── 📄 package-lock.json           # Locked dependency versions
├── 📄 bun.lockb                   # Bun package manager lock file
├── 📄 tsconfig.json               # TypeScript configuration
├── 📄 tsconfig.app.json           # App-specific TS config
├── 📄 tsconfig.node.json          # Node-specific TS config
├── 📄 vite.config.ts              # Vite bundler configuration
├── 📄 tailwind.config.ts          # Tailwind CSS configuration
├── 📄 postcss.config.js           # PostCSS configuration
├── 📄 components.json             # shadcn/ui components config
├── 📄 eslint.config.js            # ESLint linting rules
├── 📄 README.md                   # Project documentation
├── 📄 WARP.md                     # Additional documentation
└── 📄 .gitignore                  # Git ignore patterns
```

## 🔑 Key Files & Their Purpose

### Backend Files
| File | Purpose |
|------|---------|
| `app.py` | Flask application factory, main server entry point |
| `models.py` | Database models with QR generation logic |
| `config.py` | Environment configuration (dev/prod settings) |
| `requirements.txt` | Python dependencies including qrcode[pil] |
| `token_routes.py` | API endpoints for token booking/retrieval |
| `admin_routes.py` | Authentication and admin session management |
| `dashboard_routes.py` | Statistics and monitoring endpoints |

### Frontend Files
| File | Purpose |
|------|---------|
| `App.tsx` | Main React component with routing |
| `BookToken.tsx` | Token booking form interface |
| `MyTokens.tsx` | Display user's booked tokens with QR codes |
| `Dashboard.tsx` | Admin dashboard with analytics |
| `CrowdStatus.tsx` | Real-time crowd monitoring |

### Configuration Files
| File | Purpose |
|------|---------|
| `package.json` | Frontend dependencies and scripts |
| `requirements.txt` | Backend Python packages |
| `tsconfig.json` | TypeScript compiler options |
| `vite.config.ts` | Build tool configuration |
| `tailwind.config.ts` | CSS framework settings |

## 📦 Recent Changes (QR Code Update)

### Added:
- `backend/static/` - Static file directory
- `backend/static/qrs/` - QR code PNG storage
- QR generation logic in `models.py`
- `qrcode[pil]` and `Pillow` in requirements

### Modified:
- `models.py` - Added QR image generation methods
- `token_routes.py` - Updated response format
- `app.py` - Configured static file serving

## 🚀 Quick Commands

### Backend
```bash
cd backend
python -m venv venv                 # Create virtual environment
venv\Scripts\activate                # Activate (Windows)
pip install -r requirements.txt     # Install dependencies
python init_db.py                    # Initialize database
python app.py                        # Start Flask server
```

### Frontend
```bash
npm install                          # Install dependencies
npm run dev                          # Start development server
npm run build                        # Build for production
```

## 🌐 API Endpoints

### Public Endpoints
- `GET /` - API information
- `GET /health` - Server health check
- `POST /api/book-token` - Book new token
- `GET /api/my-tokens/<phone>` - Get user's tokens
- `GET /api/crowd-status` - Current crowd data
- `GET /api/forecast` - Crowd predictions
- `GET /static/qrs/<filename>` - Serve QR code images

### Protected Endpoints (Admin)
- `POST /api/login` - Admin login
- `POST /api/logout` - Admin logout
- `GET /api/check-auth` - Check authentication
- `GET /api/dashboard-data` - Dashboard statistics
- `GET /api/token-stats` - Token analytics
- `GET /api/recent-tokens` - Recent bookings

## 📊 Database Structure

### Tables
1. **users** - Pilgrim information
2. **tokens** - Booking records with QR codes
3. **admins** - Admin credentials

### Key Constraints
- Unique constraint on `tokens.qr_code`
- Unique constraint on `(user_id, slot_time)` to prevent duplicate bookings

## 🔧 Environment Variables

Create `.env` file in backend directory:
```env
FLASK_ENV=development
SECRET_KEY=your-secret-key
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your-password
MYSQL_DB=pilgrim_queue_db
```

---

*Last Updated: After QR code generation implementation*
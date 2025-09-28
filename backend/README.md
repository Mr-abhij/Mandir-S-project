# MandirSarthi Backend - Smart Pilgrim Queue Management System

Flask-based microservices backend with SQLite database for the complete pilgrim management solution.

## 🏗️ Microservices Architecture

**4 Independent Backend Services:**
- **Port 5000**: Main Backend API (Authentication, Tokens, Dashboard)
- **Port 5001**: Crowd Detection API (AI Analysis, CCTV Monitoring)
- **Port 5002**: Traffic Management API (parking, Shuttles, Traffic Flow)
- **Port 5003**: Emergency Safety API (Panic Detection, SOS, Barricades)

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- pip (Python package manager)
- SQLite (included with Python)

### Installation

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create virtual environment (recommended):**
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Configure MySQL:**
- Create a MySQL database or let the init script create it
- Update `config.py` with your MySQL credentials:
  - MYSQL_HOST (default: localhost)
  - MYSQL_USER (default: root)
  - MYSQL_PASSWORD (default: empty)
  - MYSQL_DB (default: pilgrim_queue_db)

5. **Initialize database:**
```bash
python init_db.py
```
This will:
- Create the database if it doesn't exist
- Create all required tables
- Seed admin user (username: `admin`, password: `temple123`)
- Optionally generate sample data

6. **Run the Flask application:**
```bash
python app.py
```

The backend will start on `http://localhost:5000`

## 📁 Project Structure

```
backend/
├── app.py                 # Main Flask application
├── config.py             # Configuration settings
├── models.py             # Database models (User, Token, Admin)
├── init_db.py           # Database initialization script
├── requirements.txt     # Python dependencies
├── routes/
│   ├── token_routes.py    # Pilgrim token endpoints
│   ├── admin_routes.py    # Authentication endpoints
│   └── dashboard_routes.py # Dashboard & stats endpoints
└── utils/
    └── mock_data.py       # Mock data generators
```

## 🌐 API Endpoints

### Pilgrim APIs
- `POST /api/book-token` - Book a new darshan token
- `GET /api/my-tokens?phone=xxx` - Get tokens for a phone number
- `GET /api/my-tokens/<phone>` - Alternative endpoint for tokens
- `POST /api/check-in/<token_id>` - Check in a token
- `POST /api/complete/<token_id>` - Mark token as completed

### Authentication APIs
- `POST /api/login` - Admin login
- `POST /api/logout` - Admin logout
- `GET /api/check-auth` - Check authentication status

### Dashboard APIs (Protected)
- `GET /api/dashboard-data` - Get comprehensive dashboard stats
- `GET /api/token-stats` - Get token statistics
- `GET /api/recent-tokens` - Get recent token bookings
- `GET /api/user-stats` - Get user statistics

### Public APIs
- `GET /api/crowd-status` - Get current crowd status
- `GET /api/forecast` - Get crowd forecast data
- `GET /api/waiting-times` - Get current waiting times

## 🔐 Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `temple123`

## 🛠️ Environment Variables

Create a `.env` file in the backend directory:

```env
# Flask
FLASK_ENV=development
SECRET_KEY=your-secret-key-here
PORT=5000

# MySQL Database
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your-password
MYSQL_DB=pilgrim_queue_db
MYSQL_PORT=3306
```

## 🧪 Testing

Test the API using curl or a tool like Postman:

```bash
# Test root endpoint
curl http://localhost:5000/

# Book a token
curl -X POST http://localhost:5000/api/book-token \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","phone":"9876543210","idProof":"AADHAAR123","slotTime":"10:00"}'

# Admin login
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"temple123"}'
```

## 🔄 Frontend Integration

The backend is configured with CORS to accept requests from:
- `http://localhost:8080` (React dev server)
- `http://localhost:3000`
- `http://127.0.0.1:8080`

Update the React frontend's API base URL to point to `http://localhost:5000/api`

## 📝 Notes

- Sessions are used for authentication (not JWT)
- Session data is stored in the filesystem
- Mock data is generated for crowd status and forecasts
- The system supports multiple tokens per user
- All timestamps are in UTC

## 🐛 Troubleshooting

**MySQL Connection Error:**
- Ensure MySQL server is running
- Check credentials in `config.py`
- Verify user has CREATE DATABASE permissions

**Port Already in Use:**
- Change the port in `app.py` or set PORT environment variable

**Module Import Errors:**
- Ensure virtual environment is activated
- Run `pip install -r requirements.txt` again

## 📄 License

This is a demo project for the Smart Pilgrim Queue Management System.
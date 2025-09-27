#!/usr/bin/env python
"""
Simple Flask server startup script
"""
import os
import sys

# Set environment to development
os.environ['FLASK_ENV'] = 'development'

# Import and run the app
from app import app

if __name__ == '__main__':
    print("\n🛕 Starting Smart Pilgrim Queue Management System")
    print("=" * 50)
    print("Backend URL: http://localhost:5000")
    print("Frontend URL: http://localhost:5173 (or npm run dev)")
    print("\nEndpoints:")
    print("  - Dashboard Stats: GET /api/dashboard-stats")
    print("  - Book Token: POST /api/book-token")
    print("  - Token Stats: GET /api/token-stats")
    print("\nPress CTRL+C to quit")
    print("=" * 50 + "\n")
    
    app.run(host='0.0.0.0', port=5000, debug=True)
#!/usr/bin/env python3
"""
Fixed startup script for the main Flask API
"""
import os
import sys

# Add backend to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

from backend.app import create_app

def start_api():
    """Start the main Flask API with proper configuration"""
    
    print("🛕 Starting MandirSarthi Main API...")
    print("=" * 50)
    
    try:
        # Create the Flask app
        app = create_app()
        
        # Print available routes for debugging
        print("📍 Available API Routes:")
        for rule in app.url_map.iter_rules():
            methods = ', '.join(rule.methods - {'HEAD', 'OPTIONS'})
            print(f"  {methods:10} {rule.rule}")
        
        print("\n🚀 Starting server on http://localhost:5000")
        print("📋 API Base URL: http://localhost:5000/api")
        print("🎫 Token Booking: POST http://localhost:5000/api/book-token")
        print("\nPress CTRL+C to stop\n")
        
        # Start the server
        app.run(
            host='127.0.0.1',
            port=5000,
            debug=True,
            use_reloader=False  # Prevent double startup in debug mode
        )
        
    except Exception as e:
        print(f"❌ Error starting API: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    start_api()

#!/usr/bin/env python3
"""
Debug script to check Flask routes
"""
import sys
import os
sys.path.append('backend')

from backend.app import create_app

def debug_routes():
    print("🔍 Debugging Flask Routes...")
    
    try:
        app = create_app()
        
        print(f"✅ App created successfully")
        print(f"📋 App name: {app.name}")
        
        # List all routes
        print("\n📍 Available Routes:")
        for rule in app.url_map.iter_rules():
            print(f"  {rule.methods} {rule.rule}")
        
        # Test app context
        with app.app_context():
            print("\n✅ App context working")
            
        return app
        
    except Exception as e:
        print(f"❌ Error creating app: {e}")
        import traceback
        traceback.print_exc()
        return None

if __name__ == "__main__":
    app = debug_routes()
    
    if app:
        print("\n🚀 Starting test server...")
        try:
            app.run(host='127.0.0.1', port=5000, debug=True)
        except Exception as e:
            print(f"❌ Error starting server: {e}")

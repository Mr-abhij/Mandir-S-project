#!/usr/bin/env python3
"""
Quick API test script to check if the booking endpoint works
"""
import requests
import json

def test_api():
    base_url = "http://localhost:5000"
    
    print("🔍 Testing MandirSarthi API...")
    
    # Test 1: Check if API is running
    try:
        response = requests.get(f"{base_url}/")
        print(f"✅ API Status: {response.status_code}")
        if response.status_code == 200:
            print(f"📋 API Info: {response.json()}")
    except Exception as e:
        print(f"❌ API not responding: {e}")
        return False
    
    # Test 2: Test token booking endpoint
    booking_data = {
        "name": "Test User",
        "phone": "9876543210",
        "idProof": "AADHAR123456789",
        "slotTime": "2024-01-01T10:00:00",
        "memberCount": 2
    }
    
    try:
        response = requests.post(
            f"{base_url}/api/book-token",
            json=booking_data,
            headers={"Content-Type": "application/json"}
        )
        print(f"🎫 Booking Status: {response.status_code}")
        print(f"📝 Response: {response.text}")
        
        if response.status_code == 201:
            print("✅ Token booking works!")
            return True
        else:
            print("❌ Token booking failed!")
            return False
            
    except Exception as e:
        print(f"❌ Booking request failed: {e}")
        return False

if __name__ == "__main__":
    test_api()

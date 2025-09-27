#!/usr/bin/env python3
"""
Test script to demonstrate QR code functionality
Shows how the new QR generation and check-in process works
"""

import requests
import json
from datetime import datetime, timedelta

# Backend URL
BASE_URL = "http://localhost:5000"

def test_qr_flow():
    """Test the complete QR code flow"""
    print("🛕 Testing Smart Pilgrim QR Code Flow")
    print("=" * 50)
    
    # 1. Book a token
    print("\n1. Booking a test token...")
    booking_data = {
        "name": "Test Pilgrim",
        "phone": "9876543210",
        "idProof": "AADHAR123456789",
        "slotTime": (datetime.now() + timedelta(hours=1)).isoformat() + "Z"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/api/book-token", json=booking_data)
        if response.status_code == 201:
            result = response.json()
            print(f"✅ Token booked successfully!")
            print(f"   Token ID: {result['token_id']}")
            print(f"   QR URL: {result.get('qr_url', 'N/A')}")
            
            token_id = result['token_id']
            
            # 2. Test the QR check-in endpoint
            print(f"\n2. Testing QR check-in with token: {token_id}")
            checkin_url = f"{BASE_URL}/checkin/{token_id}"
            print(f"   QR Code URL: {checkin_url}")
            
            checkin_response = requests.get(checkin_url)
            print(f"   Response Status: {checkin_response.status_code}")
            print(f"   Response: {json.dumps(checkin_response.json(), indent=2)}")
            
            # 3. Test duplicate check-in (should handle gracefully)
            print(f"\n3. Testing duplicate check-in...")
            duplicate_response = requests.get(checkin_url)
            print(f"   Response Status: {duplicate_response.status_code}")
            print(f"   Response: {json.dumps(duplicate_response.json(), indent=2)}")
            
        else:
            print(f"❌ Failed to book token: {response.status_code}")
            print(f"   Response: {response.text}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Could not connect to backend. Make sure Flask server is running on http://localhost:5000")
    except Exception as e:
        print(f"❌ Error: {e}")

def test_invalid_token():
    """Test invalid token handling"""
    print(f"\n4. Testing invalid token...")
    invalid_url = f"{BASE_URL}/checkin/INVALID_TOKEN_12345"
    try:
        response = requests.get(invalid_url)
        print(f"   Response Status: {response.status_code}")
        print(f"   Response: {json.dumps(response.json(), indent=2)}")
    except Exception as e:
        print(f"   Error: {e}")

if __name__ == "__main__":
    test_qr_flow()
    test_invalid_token()
    print("\n✨ Test completed!")
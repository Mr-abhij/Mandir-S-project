#!/usr/bin/env python3
"""
Direct Fast2SMS API test with exact format from documentation
"""
import requests

def test_fast2sms_direct():
    print("🧪 Testing Fast2SMS with exact documentation format...")
    
    api_key = "yP1EKoGRIX8NhUrcL7W28nInXMirrtIxLqrrAOTAOeLXKUL2CUS6zhJCIs0G"
    
    # Test 1: Try GET request format (as shown in documentation)
    print("\n📤 Test 1: GET request format")
    try:
        url = f"https://www.fast2sms.com/dev/wallet?authorization={api_key}"
        response = requests.get(url, timeout=10)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test 2: Try POST with different payload
    print("\n📤 Test 2: POST request format")
    try:
        url = "https://www.fast2sms.com/dev/bulk"
        
        payload = {
            'message': 'Test from MandirSarthi',
            'numbers': '9876543210',
            'route': 'q'
        }
        
        headers = {
            'authorization': api_key,
            'Content-Type': 'application/x-www-form-urlencoded'
        }
        
        response = requests.post(url, data=payload, headers=headers, timeout=15)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"JSON Response: {data}")
            
    except Exception as e:
        print(f"Error: {e}")
    
    # Test 3: Try different endpoint
    print("\n📤 Test 3: BulkV2 endpoint")
    try:
        url = "https://www.fast2sms.com/dev/bulkV2"
        
        payload = {
            'message': 'Test from MandirSarthi',
            'numbers': '9876543210',
            'route': 'q',
            'language': 'english'
        }
        
        headers = {
            'authorization': api_key
        }
        
        response = requests.post(url, data=payload, headers=headers, timeout=15)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_fast2sms_direct()

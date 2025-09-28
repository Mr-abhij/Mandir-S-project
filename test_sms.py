#!/usr/bin/env python3
"""
Test SMS configuration and Fast2SMS API
"""
import os
import sys
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv('backend/.env')

def test_sms_config():
    print("🔍 Testing SMS Configuration...")
    print("=" * 50)
    
    # Check environment variables
    sms_api_key = os.getenv('SMS_API_KEY')
    sms_demo_mode = os.getenv('SMS_DEMO_MODE', 'true')
    
    print(f"📋 SMS_API_KEY: {'✅ Set' if sms_api_key and sms_api_key != '2A5oRXk9MODWx3C7E0hg1ndvzlIacwPTH8pFQSKVUZY4jmtbs6FQyaEigZrvfc4GHI23dhomPDnt9N8j' else '❌ Not set or default'}")
    print(f"📋 SMS_DEMO_MODE: {sms_demo_mode}")
    print(f"📋 API Key (first 10 chars): {sms_api_key[:10] if sms_api_key else 'None'}...")
    
    if not sms_api_key or sms_api_key == 'YOUR_FAST2SMS_API_KEY_HERE':
        print("\n❌ SMS API Key not configured properly!")
        print("Please update the SMS_API_KEY in backend/.env file")
        return False
    
    # Test Fast2SMS API
    print(f"\n🧪 Testing Fast2SMS API...")
    
    try:
        url = "https://www.fast2sms.com/dev/bulkV2"
        
        # Test payload
        payload = {
            'authorization': sms_api_key,
            'message': 'Test message from MandirSarthi',
            'numbers': '9876543210',  # Test number
            'route': 'q',
            'sender_id': 'TEMPLE'
        }
        
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Cache-Control': 'no-cache'
        }
        
        print(f"📤 Sending test request to Fast2SMS...")
        response = requests.post(url, data=payload, headers=headers, timeout=15)
        response_data = response.json()
        
        print(f"📥 Response Status: {response.status_code}")
        print(f"📥 Response Data: {response_data}")
        
        if response.status_code == 200 and response_data.get('return') == True:
            print("✅ Fast2SMS API is working!")
            return True
        else:
            print("❌ Fast2SMS API test failed!")
            if 'message' in response_data:
                print(f"Error: {response_data['message']}")
            return False
            
    except Exception as e:
        print(f"❌ Error testing Fast2SMS: {e}")
        return False

def test_phone_number():
    print(f"\n📱 Phone Number Format Test...")
    test_numbers = ['9876543210', '+919876543210', '919876543210']
    
    for phone in test_numbers:
        # Normalize like the SMS service does
        phone_clean = phone.replace('+91', '').replace('+', '')[-10:]
        print(f"Input: {phone} → Cleaned: {phone_clean}")

if __name__ == "__main__":
    test_sms_config()
    test_phone_number()
    
    print(f"\n🔧 Next Steps:")
    print("1. Make sure your Fast2SMS API key is correct")
    print("2. Check if your Fast2SMS account has sufficient balance")
    print("3. Verify your Fast2SMS account is activated")
    print("4. Try booking a token with your actual phone number")

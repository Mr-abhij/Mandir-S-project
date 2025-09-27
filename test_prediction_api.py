#!/usr/bin/env python3
"""
Test script for the Prediction API
This script tests all the API endpoints to ensure they work correctly
"""

import requests
import json
import time
from datetime import datetime

API_BASE = 'http://localhost:5000/api/prediction'

def test_health():
    """Test the health check endpoint"""
    print("Testing health check...")
    try:
        response = requests.get('http://localhost:5000/api/health')
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Health check passed: {data}")
            return True
        else:
            print(f"❌ Health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Health check error: {e}")
        return False

def test_current_prediction():
    """Test the current prediction endpoint"""
    print("\nTesting current prediction...")
    try:
        response = requests.get(f'{API_BASE}/current')
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Current prediction: {data}")
            return True
        else:
            print(f"❌ Current prediction failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Current prediction error: {e}")
        return False

def test_forecast():
    """Test the forecast endpoint"""
    print("\nTesting forecast...")
    try:
        response = requests.get(f'{API_BASE}/forecast?days=7')
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Forecast: {len(data['forecast'])} days predicted")
            return True
        else:
            print(f"❌ Forecast failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Forecast error: {e}")
        return False

def test_historical():
    """Test the historical data endpoint"""
    print("\nTesting historical data...")
    try:
        response = requests.get(f'{API_BASE}/historical')
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Historical data: {len(data['historical_data'])} records")
            return True
        else:
            print(f"❌ Historical data failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Historical data error: {e}")
        return False

def test_trends():
    """Test the trends endpoint"""
    print("\nTesting trends...")
    try:
        response = requests.get(f'{API_BASE}/trends')
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Trends: {data}")
            return True
        else:
            print(f"❌ Trends failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Trends error: {e}")
        return False

def main():
    """Run all tests"""
    print("=" * 50)
    print("PREDICTION API TEST SUITE")
    print("=" * 50)
    print(f"Testing API at: {API_BASE}")
    print(f"Test started at: {datetime.now()}")
    print("=" * 50)
    
    tests = [
        test_health,
        test_current_prediction,
        test_forecast,
        test_historical,
        test_trends
    ]
    
    passed = 0
    total = len(tests)
    
    for test in tests:
        if test():
            passed += 1
        time.sleep(1)  # Small delay between tests
    
    print("\n" + "=" * 50)
    print(f"TEST RESULTS: {passed}/{total} tests passed")
    if passed == total:
        print("🎉 All tests passed! The API is working correctly.")
    else:
        print("⚠️  Some tests failed. Check the API server and data files.")
    print("=" * 50)

if __name__ == "__main__":
    main()

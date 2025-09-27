from flask import Flask, jsonify, request
from flask_cors import CORS
import threading
import time
from crowd_detection import detector
import json

app = Flask(__name__)
CORS(app)

# Global variable to track API status
api_running = False

@app.route('/api/crowd-status', methods=['GET'])
def get_crowd_status():
    """Get current crowd status for all locations"""
    try:
        data = detector.get_crowd_data()
        return jsonify({
            'success': True,
            'data': data
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/crowd-status/<location>', methods=['GET'])
def get_location_status(location):
    """Get crowd status for a specific location"""
    try:
        data = detector.get_crowd_data()
        if location in data:
            return jsonify({
                'success': True,
                'data': data[location]
            })
        else:
            return jsonify({
                'success': False,
                'error': f'Location {location} not found'
            }), 404
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'detection_running': api_running,
        'timestamp': time.time()
    })

@app.route('/api/heatmap/<location>', methods=['GET'])
def get_heatmap(location):
    """Get heatmap image for a specific location"""
    try:
        heatmap_data = detector.get_heatmap_image(location)
        if heatmap_data:
            return jsonify({
                'success': True,
                'image': f"data:image/jpeg;base64,{heatmap_data}",
                'location': location
            })
        else:
            return jsonify({
                'success': False,
                'error': f'Could not generate heatmap for {location}'
            }), 404
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/heatmap/all', methods=['GET'])
def get_all_heatmaps():
    """Get heatmap images for all locations"""
    try:
        heatmaps = {}
        for location in ['main_gate', 'rear_gate', 'hall', 'entrance']:
            heatmap_data = detector.get_heatmap_image(location)
            if heatmap_data:
                heatmaps[location] = f"data:image/jpeg;base64,{heatmap_data}"
        
        return jsonify({
            'success': True,
            'heatmaps': heatmaps
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

def start_detection():
    """Start crowd detection in a separate thread"""
    global api_running
    try:
        detector.start_detection()
        api_running = True
        print("Crowd detection started successfully")
    except Exception as e:
        print(f"Error starting crowd detection: {e}")
        api_running = False

if __name__ == '__main__':
    # Start crowd detection
    detection_thread = threading.Thread(target=start_detection)
    detection_thread.daemon = True
    detection_thread.start()
    
    # Wait a moment for detection to initialize
    time.sleep(2)
    
    print("Starting Crowd Status API server...")
    print("Available endpoints:")
    print("  GET /api/crowd-status - Get all locations")
    print("  GET /api/crowd-status/<location> - Get specific location")
    print("  GET /api/heatmap/<location> - Get heatmap for location")
    print("  GET /api/heatmap/all - Get all heatmaps")
    print("  GET /api/health - Health check")
    
    app.run(host='0.0.0.0', port=5001, debug=True)

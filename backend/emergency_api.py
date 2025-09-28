"""
Emergency & Safety Management API
Handles panic detection, smart barricades, and emergency response
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime, timedelta
import random
import time
import threading
import json

app = Flask(__name__)
CORS(app)

# Global state for emergency systems
emergency_state = {
    'panic_alerts': [],
    'barricades': {
        'main_entrance': {'status': 'open', 'crowd_pressure': 'normal', 'last_updated': datetime.now()},
        'side_entrance': {'status': 'open', 'crowd_pressure': 'normal', 'last_updated': datetime.now()},
        'exit_gate_1': {'status': 'open', 'crowd_pressure': 'normal', 'last_updated': datetime.now()},
        'exit_gate_2': {'status': 'open', 'crowd_pressure': 'normal', 'last_updated': datetime.now()},
        'emergency_exit': {'status': 'closed', 'crowd_pressure': 'normal', 'last_updated': datetime.now()}
    },
    'emergency_response': {
        'active_incidents': [],
        'response_teams': {
            'medical': {'available': 3, 'deployed': 0, 'response_time': '2-3 minutes'},
            'security': {'available': 8, 'deployed': 2, 'response_time': '1-2 minutes'},
            'fire_safety': {'available': 2, 'deployed': 0, 'response_time': '3-4 minutes'}
        }
    },
    'panic_detection': {
        'sensors': [
            {'id': 'sensor_1', 'location': 'Main Temple Area', 'status': 'active', 'crowd_density': 0.6},
            {'id': 'sensor_2', 'location': 'Queue Area', 'status': 'active', 'crowd_density': 0.4},
            {'id': 'sensor_3', 'location': 'Parking Area', 'status': 'active', 'crowd_density': 0.3},
            {'id': 'sensor_4', 'location': 'Food Court', 'status': 'active', 'crowd_density': 0.2}
        ],
        'ai_analysis': {
            'crowd_behavior': 'normal',
            'movement_pattern': 'orderly',
            'noise_level': 'normal',
            'panic_probability': 0.05
        }
    }
}

def simulate_real_time_monitoring():
    """Background thread to simulate real-time panic detection"""
    while True:
        # Update sensor data
        for sensor in emergency_state['panic_detection']['sensors']:
            # Simulate crowd density changes
            sensor['crowd_density'] = max(0.1, min(0.9, sensor['crowd_density'] + random.uniform(-0.1, 0.1)))
            
        # Update AI analysis
        avg_density = sum(s['crowd_density'] for s in emergency_state['panic_detection']['sensors']) / 4
        
        if avg_density > 0.8:
            emergency_state['panic_detection']['ai_analysis']['crowd_behavior'] = 'dense'
            emergency_state['panic_detection']['ai_analysis']['panic_probability'] = min(0.7, avg_density)
        elif avg_density > 0.6:
            emergency_state['panic_detection']['ai_analysis']['crowd_behavior'] = 'moderate'
            emergency_state['panic_detection']['ai_analysis']['panic_probability'] = min(0.3, avg_density * 0.5)
        else:
            emergency_state['panic_detection']['ai_analysis']['crowd_behavior'] = 'normal'
            emergency_state['panic_detection']['ai_analysis']['panic_probability'] = max(0.05, avg_density * 0.1)
            
        # Check for panic conditions and auto-trigger barricade adjustments
        if emergency_state['panic_detection']['ai_analysis']['panic_probability'] > 0.6:
            auto_adjust_barricades('high_density_detected')
            
        time.sleep(5)  # Update every 5 seconds

def auto_adjust_barricades(trigger_reason):
    """Automatically adjust barricades based on crowd conditions"""
    if trigger_reason == 'high_density_detected':
        # Open emergency exits
        emergency_state['barricades']['emergency_exit']['status'] = 'open'
        emergency_state['barricades']['emergency_exit']['last_updated'] = datetime.now()
        
        # Adjust main entrances
        for gate in ['main_entrance', 'side_entrance']:
            if emergency_state['barricades'][gate]['crowd_pressure'] == 'normal':
                emergency_state['barricades'][gate]['crowd_pressure'] = 'high'
                emergency_state['barricades'][gate]['last_updated'] = datetime.now()

# Start background monitoring
monitoring_thread = threading.Thread(target=simulate_real_time_monitoring, daemon=True)
monitoring_thread.start()

@app.route('/api/emergency/panic-detection', methods=['GET'])
def get_panic_detection_status():
    """Get real-time panic detection status"""
    return jsonify({
        'success': True,
        'data': emergency_state['panic_detection'],
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/emergency/panic-alert', methods=['POST'])
def trigger_panic_alert():
    """Trigger a panic alert (SOS button or automatic detection)"""
    data = request.get_json()
    
    alert = {
        'id': f"alert_{len(emergency_state['panic_alerts']) + 1}",
        'type': data.get('type', 'manual'),  # manual, automatic, sensor
        'location': data.get('location', 'Unknown'),
        'severity': data.get('severity', 'medium'),  # low, medium, high, critical
        'description': data.get('description', 'Emergency alert triggered'),
        'timestamp': datetime.now().isoformat(),
        'status': 'active',
        'response_time': None
    }
    
    emergency_state['panic_alerts'].append(alert)
    
    # Auto-deploy response teams for high/critical alerts
    if alert['severity'] in ['high', 'critical']:
        deploy_emergency_response(alert)
    
    return jsonify({
        'success': True,
        'message': 'Panic alert triggered successfully',
        'alert_id': alert['id'],
        'estimated_response_time': '1-3 minutes'
    })

@app.route('/api/emergency/barricades', methods=['GET'])
def get_barricade_status():
    """Get current status of all smart barricades"""
    return jsonify({
        'success': True,
        'data': emergency_state['barricades'],
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/emergency/barricades/<barricade_id>', methods=['POST'])
def control_barricade(barricade_id):
    """Control individual barricade (open/close/partial)"""
    data = request.get_json()
    action = data.get('action', 'open')  # open, close, partial
    
    if barricade_id not in emergency_state['barricades']:
        return jsonify({
            'success': False,
            'message': 'Barricade not found'
        }), 404
    
    emergency_state['barricades'][barricade_id]['status'] = action
    emergency_state['barricades'][barricade_id]['last_updated'] = datetime.now()
    
    return jsonify({
        'success': True,
        'message': f'Barricade {barricade_id} {action}ed successfully',
        'barricade_status': emergency_state['barricades'][barricade_id]
    })

@app.route('/api/emergency/response-teams', methods=['GET'])
def get_response_teams():
    """Get status of emergency response teams"""
    return jsonify({
        'success': True,
        'data': emergency_state['emergency_response'],
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/emergency/deploy-team', methods=['POST'])
def deploy_emergency_team():
    """Deploy emergency response team"""
    data = request.get_json()
    team_type = data.get('team_type', 'security')  # medical, security, fire_safety
    location = data.get('location', 'Unknown')
    
    if team_type not in emergency_state['emergency_response']['response_teams']:
        return jsonify({
            'success': False,
            'message': 'Invalid team type'
        }), 400
    
    team = emergency_state['emergency_response']['response_teams'][team_type]
    
    if team['available'] > 0:
        team['available'] -= 1
        team['deployed'] += 1
        
        incident = {
            'id': f"incident_{len(emergency_state['emergency_response']['active_incidents']) + 1}",
            'team_type': team_type,
            'location': location,
            'deployed_at': datetime.now().isoformat(),
            'status': 'responding',
            'estimated_arrival': (datetime.now() + timedelta(minutes=random.randint(1, 4))).isoformat()
        }
        
        emergency_state['emergency_response']['active_incidents'].append(incident)
        
        return jsonify({
            'success': True,
            'message': f'{team_type.title()} team deployed successfully',
            'incident_id': incident['id'],
            'estimated_arrival': incident['estimated_arrival']
        })
    else:
        return jsonify({
            'success': False,
            'message': f'No {team_type} teams available'
        }), 400

def deploy_emergency_response(alert):
    """Automatically deploy appropriate response teams based on alert"""
    if alert['severity'] == 'critical':
        # Deploy all available teams
        for team_type in emergency_state['emergency_response']['response_teams']:
            if emergency_state['emergency_response']['response_teams'][team_type]['available'] > 0:
                deploy_emergency_team_internal(team_type, alert['location'])
    elif alert['severity'] == 'high':
        # Deploy security and medical
        for team_type in ['security', 'medical']:
            if emergency_state['emergency_response']['response_teams'][team_type]['available'] > 0:
                deploy_emergency_team_internal(team_type, alert['location'])

def deploy_emergency_team_internal(team_type, location):
    """Internal function to deploy teams"""
    team = emergency_state['emergency_response']['response_teams'][team_type]
    if team['available'] > 0:
        team['available'] -= 1
        team['deployed'] += 1

@app.route('/api/emergency/alerts', methods=['GET'])
def get_emergency_alerts():
    """Get all emergency alerts"""
    return jsonify({
        'success': True,
        'data': emergency_state['panic_alerts'],
        'active_count': len([a for a in emergency_state['panic_alerts'] if a['status'] == 'active']),
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/emergency/alerts/<alert_id>/resolve', methods=['POST'])
def resolve_alert(alert_id):
    """Mark an emergency alert as resolved"""
    for alert in emergency_state['panic_alerts']:
        if alert['id'] == alert_id:
            alert['status'] = 'resolved'
            alert['resolved_at'] = datetime.now().isoformat()
            return jsonify({
                'success': True,
                'message': 'Alert resolved successfully'
            })
    
    return jsonify({
        'success': False,
        'message': 'Alert not found'
    }), 404

@app.route('/api/emergency/crowd-analysis', methods=['GET'])
def get_crowd_analysis():
    """Get AI-powered crowd behavior analysis"""
    analysis = emergency_state['panic_detection']['ai_analysis']
    
    # Add recommendations based on current state
    recommendations = []
    if analysis['panic_probability'] > 0.6:
        recommendations.append("CRITICAL: High panic probability detected - deploy emergency teams")
        recommendations.append("Open all emergency exits immediately")
        recommendations.append("Activate crowd dispersal protocols")
    elif analysis['panic_probability'] > 0.3:
        recommendations.append("WARNING: Elevated crowd density - monitor closely")
        recommendations.append("Prepare emergency response teams")
        recommendations.append("Consider opening additional exits")
    else:
        recommendations.append("Normal conditions - continue regular monitoring")
    
    return jsonify({
        'success': True,
        'data': {
            **analysis,
            'recommendations': recommendations,
            'risk_level': 'critical' if analysis['panic_probability'] > 0.6 else 
                         'high' if analysis['panic_probability'] > 0.3 else 'normal'
        },
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/emergency/evacuation-routes', methods=['GET'])
def get_evacuation_routes():
    """Get optimal evacuation routes based on current conditions"""
    routes = [
        {
            'id': 'route_1',
            'name': 'Main Exit Route',
            'capacity': 500,
            'current_load': random.randint(50, 200),
            'estimated_time': '3-5 minutes',
            'status': 'available',
            'waypoints': ['Main Temple', 'Courtyard', 'Main Gate', 'Parking Area']
        },
        {
            'id': 'route_2',
            'name': 'Emergency Exit Route',
            'capacity': 300,
            'current_load': random.randint(20, 100),
            'estimated_time': '2-3 minutes',
            'status': 'available',
            'waypoints': ['Side Area', 'Emergency Gate', 'Side Parking']
        },
        {
            'id': 'route_3',
            'name': 'VIP Exit Route',
            'capacity': 150,
            'current_load': random.randint(10, 50),
            'estimated_time': '1-2 minutes',
            'status': 'priority_only',
            'waypoints': ['VIP Area', 'Private Exit', 'VIP Parking']
        }
    ]
    
    return jsonify({
        'success': True,
        'data': routes,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'Emergency & Safety Management API',
        'timestamp': datetime.now().isoformat(),
        'active_alerts': len([a for a in emergency_state['panic_alerts'] if a['status'] == 'active'])
    })

if __name__ == '__main__':
    print("🚨 Emergency & Safety Management API starting...")
    print("📍 Available endpoints:")
    print("   GET  /api/emergency/panic-detection - Real-time panic detection")
    print("   POST /api/emergency/panic-alert - Trigger panic alert")
    print("   GET  /api/emergency/barricades - Smart barricade status")
    print("   POST /api/emergency/barricades/<id> - Control barricades")
    print("   GET  /api/emergency/response-teams - Emergency teams status")
    print("   POST /api/emergency/deploy-team - Deploy response team")
    print("   GET  /api/emergency/alerts - All emergency alerts")
    print("   GET  /api/emergency/crowd-analysis - AI crowd analysis")
    print("   GET  /api/emergency/evacuation-routes - Evacuation routes")
    print("🚀 Server running on http://localhost:5003")
    
    app.run(debug=True, host='0.0.0.0', port=5003)

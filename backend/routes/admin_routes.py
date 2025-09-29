# """
# Admin authentication routes
# Handles login, logout, and session management
# """
# from flask import Blueprint, request, jsonify, session
# from models import db, Admin
# from functools import wraps

# admin_bp = Blueprint('admin', __name__)

# def login_required(f):
#     """
#     Decorator to check if admin is logged in
#     """
#     @wraps(f)
#     def decorated_function(*args, **kwargs):
#         if 'admin_id' not in session:
#             return jsonify({
#                 'success': False,
#                 'message': 'Authentication required'
#             }), 401
#         return f(*args, **kwargs)
#     return decorated_function

# @admin_bp.route('/login', methods=['POST'])
# def login():
#     """
#     Admin login with fixed credentials
#     Expected JSON: {username, password}
#     Credentials: username=admin, password=temple123
#     Returns: {success, message, admin}
#     """
#     try:
#         data = request.get_json()
        
#         # Validate required fields
#         if not data or 'username' not in data or 'password' not in data:
#             return jsonify({
#                 'success': False,
#                 'message': 'Username and password are required'
#             }), 400
        
#         username = data.get('username')
#         password = data.get('password')
        
#         # Find admin by username
#         admin = Admin.query.filter_by(username=username).first()
        
#         if not admin:
#             return jsonify({
#                 'success': False,
#                 'message': 'Invalid credentials'
#             }), 401
        
#         # Check password
#         if not admin.check_password(password):
#             return jsonify({
#                 'success': False,
#                 'message': 'Invalid credentials'
#             }), 401
        
#         # Update last login
#         admin.update_last_login()
#         db.session.commit()
        
#         # Create session
#         session['admin_id'] = admin.id
#         session['admin_username'] = admin.username
#         session.permanent = False  # Session expires when browser closes
        
#         return jsonify({
#             'success': True,
#             'message': 'Login successful',
#             'admin': admin.to_dict()
#         }), 200
        
#     except Exception as e:
#         return jsonify({
#             'success': False,
#             'message': f'Login error: {str(e)}'
#         }), 500

# @admin_bp.route('/logout', methods=['POST'])
# def logout():
#     """
#     Admin logout - clear session
#     Returns: {success, message}
#     """
#     try:
#         # Clear session
#         session.pop('admin_id', None)
#         session.pop('admin_username', None)
#         session.clear()
        
#         return jsonify({
#             'success': True,
#             'message': 'Logged out successfully'
#         }), 200
        
#     except Exception as e:
#         return jsonify({
#             'success': False,
#             'message': f'Logout error: {str(e)}'
#         }), 500

# @admin_bp.route('/check-auth', methods=['GET'])
# def check_auth():
#     """
#     Check if admin is authenticated
#     Returns: {authenticated, admin}
#     """
#     try:
#         if 'admin_id' in session:
#             admin = Admin.query.get(session['admin_id'])
#             if admin:
#                 return jsonify({
#                     'authenticated': True,
#                     'admin': admin.to_dict()
#                 }), 200
        
#         return jsonify({
#             'authenticated': False,
#             'admin': None
#         }), 200
        
#     except Exception as e:
#         return jsonify({
#             'authenticated': False,
#             'error': str(e)
#         }), 500

# @admin_bp.route('/admin/login', methods=['POST'])
# def admin_login_alt():
#     """
#     Alternative admin login endpoint (matches React frontend)
#     Expected JSON: {username, password}
#     Returns: {success, token, message}
#     """
#     try:
#         data = request.get_json()
        
#         username = data.get('username', '')
#         password = data.get('password', '')
        
#         # Check fixed credentials
#         if username == 'admin' and password == 'temple123':
#             # Find or create admin
#             admin = Admin.query.filter_by(username=username).first()
            
#             if admin:
#                 # Update last login
#                 admin.update_last_login()
#                 db.session.commit()
            
#             # Create session
#             session['admin_id'] = admin.id if admin else 1
#             session['admin_username'] = username
#             session.permanent = False
            
#             return jsonify({
#                 'success': True,
#                 'token': 'session-based-auth',  # Not using JWT, but returning for compatibility
#                 'message': 'Login successful'
#             }), 200
#         else:
#             return jsonify({
#                 'success': False,
#                 'message': 'Invalid credentials'
#             }), 401
            
#     except Exception as e:
#         return jsonify({
#             'success': False,
#             'message': f'Login error: {str(e)}'
#         }), 500

# @admin_bp.route('/protected-test', methods=['GET'])
# @login_required
# def protected_test():
#     """
#     Test protected route
#     Returns: {success, message, admin_id}
#     """
#     return jsonify({
#         'success': True,
#         'message': 'You have access to this protected route',
#         'admin_id': session.get('admin_id'),
#         'admin_username': session.get('admin_username')
#     }), 200

# """
# Admin authentication routes
# Handles login, logout, and session management
# """
# from flask import Blueprint, request, jsonify, session
# from models import db, Admin
# from functools import wraps

# admin_bp = Blueprint('admin', __name__)

# def login_required(f):
#     """Decorator to check if admin is logged in"""
#     @wraps(f)
#     def decorated_function(*args, **kwargs):
#         if 'admin_id' not in session:
#             return jsonify({'success': False, 'message': 'Authentication required'}), 401
#         return f(*args, **kwargs)
#     return decorated_function

# @admin_bp.route('/admin/login', methods=['POST'])
# def admin_login():
#     """
#     Admin login endpoint
#     Expected JSON: { "username": "admin", "password": "temple123" }
#     Returns: { success, message, token }
#     """
#     if not request.is_json:
#         return jsonify({'success': False, 'message': 'Request must be JSON'}), 400

#     data = request.get_json()
#     username = data.get('username')
#     password = data.get('password')

#     if not username or not password:
#         return jsonify({'success': False, 'message': 'Username and password are required'}), 400

#     # Check fixed credentials
#     if username == 'admin' and password == 'temple123':
#         # Find or create admin in DB
#         admin = Admin.query.filter_by(username=username).first()
#         if admin:
#             admin.update_last_login()
#             db.session.commit()

#         # Create session
#         session['admin_id'] = admin.id if admin else 1
#         session['admin_username'] = username
#         session.permanent = False

#         return jsonify({
#             'success': True,
#             'token': 'session-based-auth',
#             'message': 'Login successful'
#         }), 200

#     return jsonify({'success': False, 'message': 'Invalid credentials'}), 401

# @admin_bp.route('/logout', methods=['POST'])
# @login_required
# def logout():
#     """Admin logout - clears session"""
#     session.clear()
#     return jsonify({'success': True, 'message': 'Logged out successfully'}), 200

# @admin_bp.route('/check-auth', methods=['GET'])
# @login_required
# def check_auth():
#     """Check if admin is authenticated"""
#     admin_id = session.get('admin_id')
#     admin_username = session.get('admin_username')
#     return jsonify({'authenticated': True, 'admin_id': admin_id, 'admin_username': admin_username}), 200

# @admin_bp.route('/protected-test', methods=['GET'])
# @login_required
# def protected_test():
#     """Test protected route"""
#     return jsonify({
#         'success': True,
#         'message': 'You have access to this protected route',
#         'admin_id': session.get('admin_id'),
#         'admin_username': session.get('admin_username')
#     }), 200

"""
Admin authentication routes
Handles login, logout, and session management
"""
from flask import Blueprint, request, jsonify, session
from models import db, Admin
from functools import wraps
import requests
import json
from datetime import datetime, timedelta
import numpy as np

# Blueprint
admin_bp = Blueprint('admin', __name__)

def login_required(f):
    """Decorator to check if admin is logged in"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'admin_id' not in session:
            return jsonify({'success': False, 'message': 'Authentication required'}), 401
        return f(*args, **kwargs)
    return decorated_function

# ✅ Fixed login route with debug prints
@admin_bp.route('/admin/login', methods=['POST'])
def admin_login():
    """
    Admin login endpoint
    Expected JSON: { "username": "admin", "password": "temple123" }
    Returns: { success, message, token }
    """
    print("===== Incoming Login Request =====")
    print("Request headers:", request.headers)
    print("Raw request data:", request.data)

    try:
        data = request.get_json(force=True)  # Force parse JSON
        print("Parsed JSON data:", data)
    except Exception as e:
        print("JSON parsing error:", str(e))
        return jsonify({'success': False, 'message': f'Invalid JSON: {str(e)}'}), 400

    username = data.get('username') if data else None
    password = data.get('password') if data else None

    if not username or not password:
        return jsonify({'success': False, 'message': 'Username and password are required'}), 400

    # Check fixed credentials
    if username == 'admin' and password == 'temple123':
        # Find or create admin in DB
        admin = Admin.query.filter_by(username=username).first()
        if admin:
            admin.update_last_login()
            db.session.commit()

        # Create session
        session['admin_id'] = admin.id if admin else 1
        session['admin_username'] = username
        session.permanent = False

        return jsonify({
            'success': True,
            'token': 'session-based-auth',
            'message': 'Login successful'
        }), 200

    return jsonify({'success': False, 'message': 'Invalid credentials'}), 401

# ✅ Logout route
@admin_bp.route('/logout', methods=['POST'])
@login_required
def logout():
    """Admin logout - clears session"""
    session.clear()
    return jsonify({'success': True, 'message': 'Logged out successfully'}), 200

# ✅ Check-auth route
@admin_bp.route('/check-auth', methods=['GET'])
@login_required
def check_auth():
    """Check if admin is authenticated"""
    admin_id = session.get('admin_id')
    admin_username = session.get('admin_username')
    return jsonify({'authenticated': True, 'admin_id': admin_id, 'admin_username': admin_username}), 200

# ✅ Protected test route
@admin_bp.route('/protected-test', methods=['GET'])
@login_required
def protected_test():
    """Test protected route"""
    return jsonify({
        'success': True,
        'message': 'You have access to this protected route',
        'admin_id': session.get('admin_id'),
        'admin_username': session.get('admin_username')
    }), 200

# ✅ Live Crowd Heatmap Endpoints
@admin_bp.route('/admin/heatmap/live', methods=['GET'])
@login_required
def get_live_heatmap():
    """Get live crowd heatmap data for all locations"""
    try:
        # Get crowd detection data from the crowd API
        crowd_response = requests.get('http://localhost:5001/api/crowd/status', timeout=5)
        if crowd_response.status_code != 200:
            return jsonify({'error': 'Failed to fetch crowd data'}), 500
        
        crowd_data = crowd_response.json()
        
        # Get heatmap images for each location
        heatmap_data = {}
        locations = ['main_gate', 'rear_gate', 'hall', 'entrance']
        
        for location in locations:
            try:
                heatmap_response = requests.get(f'http://localhost:5001/api/crowd/heatmap/{location}', timeout=10)
                if heatmap_response.status_code == 200:
                    heatmap_result = heatmap_response.json()
                    heatmap_data[location] = {
                        'image': heatmap_result.get('heatmap_image'),
                        'count': crowd_data.get(location, {}).get('count', 0),
                        'level': crowd_data.get(location, {}).get('level', 'low'),
                        'wait_time': crowd_data.get(location, {}).get('wait_time', 0),
                        'last_updated': crowd_data.get(location, {}).get('last_updated')
                    }
                else:
                    # Fallback data if heatmap generation fails
                    heatmap_data[location] = {
                        'image': None,
                        'count': crowd_data.get(location, {}).get('count', 0),
                        'level': crowd_data.get(location, {}).get('level', 'low'),
                        'wait_time': crowd_data.get(location, {}).get('wait_time', 0),
                        'last_updated': crowd_data.get(location, {}).get('last_updated')
                    }
            except Exception as e:
                print(f"Error getting heatmap for {location}: {e}")
                heatmap_data[location] = {
                    'image': None,
                    'count': 0,
                    'level': 'low',
                    'wait_time': 0,
                    'last_updated': datetime.now().isoformat()
                }
        
        return jsonify({
            'success': True,
            'heatmap_data': heatmap_data,
            'overall_level': crowd_data.get('overall', 'low'),
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in get_live_heatmap: {e}")
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/admin/heatmap/density-zones', methods=['GET'])
@login_required
def get_density_zones():
    """Get crowd density zones analysis"""
    try:
        # Get current crowd data
        crowd_response = requests.get('http://localhost:5001/api/crowd/status', timeout=5)
        if crowd_response.status_code != 200:
            return jsonify({'error': 'Failed to fetch crowd data'}), 500
        
        crowd_data = crowd_response.json()
        
        # Calculate density zones
        zones = []
        locations = {
            'main_gate': {'name': 'Main Gate', 'capacity': 100},
            'rear_gate': {'name': 'Rear Gate', 'capacity': 80},
            'hall': {'name': 'Main Hall', 'capacity': 200},
            'entrance': {'name': 'Temple Entrance', 'capacity': 150}
        }
        
        for location_id, location_info in locations.items():
            location_data = crowd_data.get(location_id, {})
            count = location_data.get('count', 0)
            capacity = location_info['capacity']
            density_percentage = min(100, (count / capacity) * 100)
            
            # Determine zone status
            if density_percentage < 30:
                zone_status = 'safe'
                zone_color = '#22c55e'  # Green
            elif density_percentage < 70:
                zone_status = 'moderate'
                zone_color = '#f59e0b'  # Yellow
            else:
                zone_status = 'critical'
                zone_color = '#ef4444'  # Red
            
            zones.append({
                'id': location_id,
                'name': location_info['name'],
                'count': count,
                'capacity': capacity,
                'density_percentage': round(density_percentage, 1),
                'status': zone_status,
                'color': zone_color,
                'wait_time': location_data.get('wait_time', 0),
                'level': location_data.get('level', 'low')
            })
        
        return jsonify({
            'success': True,
            'density_zones': zones,
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in get_density_zones: {e}")
        return jsonify({'error': str(e)}), 500

# ✅ AI Crowd Forecasting Endpoints
@admin_bp.route('/admin/forecast/current', methods=['GET'])
@login_required
def get_current_forecast():
    """Get AI forecast for current day"""
    try:
        # Get prediction from the prediction API
        prediction_response = requests.get('http://localhost:5000/api/prediction/current', timeout=5)
        if prediction_response.status_code != 200:
            return jsonify({'error': 'Failed to fetch prediction data'}), 500
        
        prediction_data = prediction_response.json()
        
        # Enhance with additional insights
        predicted_tourists = prediction_data.get('predicted_tourists', 0)
        crowd_level = prediction_data.get('crowd_level', 'low')
        
        # Generate hourly breakdown (mock data based on daily prediction)
        hourly_forecast = []
        base_hourly_distribution = [0.05, 0.08, 0.12, 0.18, 0.25, 0.15, 0.10, 0.07]  # 8AM to 3PM
        
        for i, percentage in enumerate(base_hourly_distribution):
            hour = 8 + i
            hourly_count = int(predicted_tourists * percentage)
            hourly_forecast.append({
                'hour': f"{hour:02d}:00",
                'predicted_count': hourly_count,
                'level': 'high' if hourly_count > 1000 else 'medium' if hourly_count > 500 else 'low'
            })
        
        return jsonify({
            'success': True,
            'current_forecast': {
                'date': prediction_data.get('date'),
                'predicted_tourists': predicted_tourists,
                'crowd_level': crowd_level,
                'confidence': prediction_data.get('confidence', 'medium'),
                'lower_bound': prediction_data.get('lower_bound'),
                'upper_bound': prediction_data.get('upper_bound')
            },
            'hourly_forecast': hourly_forecast,
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in get_current_forecast: {e}")
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/admin/forecast/weekly', methods=['GET'])
@login_required
def get_weekly_forecast():
    """Get AI forecast for next 7 days"""
    try:
        # Get weekly forecast from prediction API
        forecast_response = requests.get('http://localhost:5000/api/prediction/forecast?days=7', timeout=5)
        if forecast_response.status_code != 200:
            return jsonify({'error': 'Failed to fetch forecast data'}), 500
        
        forecast_data = forecast_response.json()
        weekly_forecast = forecast_data.get('forecast', [])
        
        # Enhance forecast with recommendations
        enhanced_forecast = []
        for day_data in weekly_forecast:
            predicted_count = day_data.get('predicted_tourists', 0)
            crowd_level = day_data.get('crowd_level', 'low')
            
            # Generate recommendations based on prediction
            recommendations = []
            if crowd_level == 'high':
                recommendations.extend([
                    "Deploy additional security staff",
                    "Open all entry gates",
                    "Activate crowd control measures"
                ])
            elif crowd_level == 'medium':
                recommendations.extend([
                    "Monitor crowd levels closely",
                    "Prepare backup staff"
                ])
            else:
                recommendations.append("Normal operations expected")
            
            enhanced_forecast.append({
                **day_data,
                'recommendations': recommendations,
                'staff_requirement': 'high' if crowd_level == 'high' else 'medium' if crowd_level == 'medium' else 'normal'
            })
        
        return jsonify({
            'success': True,
            'weekly_forecast': enhanced_forecast,
            'generated_at': forecast_data.get('generated_at'),
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in get_weekly_forecast: {e}")
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/admin/forecast/trends', methods=['GET'])
@login_required
def get_crowd_trends():
    """Get crowd trend analysis and insights"""
    try:
        # Get trends from prediction API
        trends_response = requests.get('http://localhost:5000/api/prediction/trends', timeout=5)
        if trends_response.status_code != 200:
            return jsonify({'error': 'Failed to fetch trends data'}), 500
        
        trends_data = trends_response.json()
        
        # Generate AI insights
        trend_direction = trends_data.get('trend_direction', 'stable')
        trend_percentage = trends_data.get('trend_percentage', 0)
        
        insights = []
        if trend_direction == 'increasing' and trend_percentage > 10:
            insights.append({
                'type': 'warning',
                'title': 'Rising Crowd Trend',
                'message': f'Crowd levels have increased by {trend_percentage:.1f}% over the past week',
                'action': 'Consider increasing staff allocation'
            })
        elif trend_direction == 'decreasing' and trend_percentage > 10:
            insights.append({
                'type': 'info',
                'title': 'Declining Crowd Trend',
                'message': f'Crowd levels have decreased by {trend_percentage:.1f}% over the past week',
                'action': 'Opportunity to perform maintenance activities'
            })
        else:
            insights.append({
                'type': 'success',
                'title': 'Stable Crowd Pattern',
                'message': 'Crowd levels are following expected patterns',
                'action': 'Continue current operations'
            })
        
        return jsonify({
            'success': True,
            'trends': {
                'direction': trend_direction,
                'percentage': trend_percentage,
                'weekly_averages': trends_data.get('weekly_averages', []),
                'monthly_averages': trends_data.get('monthly_averages', []),
                'recent_average': trends_data.get('recent_average', 0)
            },
            'insights': insights,
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in get_crowd_trends: {e}")
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/admin/alerts/crowd', methods=['GET'])
@login_required
def get_crowd_alerts():
    """Get real-time crowd alerts and recommendations"""
    try:
        # Get current crowd data
        crowd_response = requests.get('http://localhost:5001/api/crowd/status', timeout=5)
        if crowd_response.status_code != 200:
            return jsonify({'error': 'Failed to fetch crowd data'}), 500
        
        crowd_data = crowd_response.json()
        
        alerts = []
        recommendations = []
        
        # Check each location for alerts
        locations = {
            'main_gate': 'Main Gate',
            'rear_gate': 'Rear Gate', 
            'hall': 'Main Hall',
            'entrance': 'Temple Entrance'
        }
        
        for location_id, location_name in locations.items():
            location_data = crowd_data.get(location_id, {})
            count = location_data.get('count', 0)
            level = location_data.get('level', 'low')
            wait_time = location_data.get('wait_time', 0)
            
            # Generate alerts based on crowd level
            if level == 'high':
                alerts.append({
                    'id': f"alert_{location_id}",
                    'type': 'critical',
                    'location': location_name,
                    'message': f'High crowd density detected at {location_name}',
                    'count': count,
                    'wait_time': wait_time,
                    'timestamp': datetime.now().isoformat()
                })
                
                recommendations.append({
                    'id': f"rec_{location_id}",
                    'priority': 'high',
                    'location': location_name,
                    'action': f'Deploy additional staff to {location_name}',
                    'reason': f'Current wait time: {wait_time} minutes'
                })
            
            elif level == 'medium' and wait_time > 15:
                alerts.append({
                    'id': f"alert_{location_id}_wait",
                    'type': 'warning',
                    'location': location_name,
                    'message': f'Extended wait time at {location_name}',
                    'count': count,
                    'wait_time': wait_time,
                    'timestamp': datetime.now().isoformat()
                })
        
        # Overall system recommendations
        overall_level = crowd_data.get('overall', 'low')
        if overall_level == 'high':
            recommendations.append({
                'id': 'rec_overall',
                'priority': 'critical',
                'location': 'Temple Complex',
                'action': 'Activate emergency crowd control protocol',
                'reason': 'Overall crowd level is critical'
            })
        
        return jsonify({
            'success': True,
            'alerts': alerts,
            'recommendations': recommendations,
            'overall_status': overall_level,
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in get_crowd_alerts: {e}")
        return jsonify({'error': str(e)}), 500

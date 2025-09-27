"""
Dashboard routes for admin panel
Protected routes for statistics and crowd management
"""
from flask import Blueprint, jsonify
from routes.admin_routes import login_required
from models import db, Token, User
from datetime import datetime, timedelta

dashboard_bp = Blueprint('dashboard', __name__)

# -------------------- DASHBOARD DATA --------------------
@dashboard_bp.route('/dashboard-data', methods=['GET'])
@login_required
def get_dashboard_data():
    try:
        total_tokens = Token.query.count()
        total_users = User.query.count()

        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        today_tokens = Token.query.filter(Token.slot_time >= today_start).count()
        today_users = User.query.filter(User.created_at >= today_start).count()

        return jsonify({
            'success': True,
            'totalTokens': total_tokens,
            'totalUsers': total_users,
            'todayTokens': today_tokens,
            'todayUsers': today_users,
            'timestamp': datetime.utcnow().isoformat()
        }), 200

    except Exception as e:
        return jsonify({'success': False, 'message': f'Error fetching dashboard data: {str(e)}'}), 500

# -------------------- TOKEN STATS --------------------
@dashboard_bp.route('/token-stats', methods=['GET'])
@login_required
def get_token_stats():
    try:
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        total_booked = Token.query.count()
        today_tokens = Token.query.filter(Token.slot_time >= today_start).count()
        checked_in = Token.query.filter_by(status='checked-in').count()
        completed = Token.query.filter_by(status='completed').count()
        upcoming = Token.query.filter_by(status='upcoming').count()
        max_daily_slots = 200
        available = max_daily_slots - today_tokens

        return jsonify({
            'totalBooked': total_booked,
            'todayBooked': today_tokens,
            'available': available,
            'checkedIn': checked_in,
            'completed': completed,
            'upcoming': upcoming,
            'timestamp': datetime.utcnow().isoformat()
        }), 200

    except Exception as e:
        return jsonify({'error': f'Error fetching token stats: {str(e)}'}), 500

# -------------------- CROWD STATUS --------------------
@dashboard_bp.route('/crowd-status', methods=['GET'])
def get_live_crowd_status():
    try:
        locations = ['MainTemple', 'QueueArea', 'FoodHall']
        checked_in = Token.query.filter_by(status='checked-in').count()
        upcoming = Token.query.filter_by(status='upcoming').count()

        response = []
        for loc in locations:
            response.append({
                'name': loc,
                'current': checked_in if loc == 'MainTemple' else upcoming if loc == 'QueueArea' else 0,
                'predicted': upcoming,
                'waitTime': max(5, checked_in // 10) if loc == 'MainTemple' else max(5, upcoming // 15) if loc == 'QueueArea' else 10
            })

        return jsonify(response), 200

    except Exception as e:
        return jsonify({'error': f'Error fetching crowd status: {str(e)}'}), 500

# -------------------- CROWD FORECAST --------------------
@dashboard_bp.route('/forecast', methods=['GET'])
def get_crowd_forecast():
    try:
        locations = ['MainTemple', 'QueueArea', 'FoodHall']
        forecast_data = []
        current_time = datetime.utcnow()

        for loc in locations:
            loc_forecast = []
            for i in range(12):
                hour = current_time + timedelta(hours=i)
                booked = Token.query.filter(
                    Token.slot_time >= hour.replace(minute=0, second=0, microsecond=0),
                    Token.slot_time < (hour + timedelta(hours=1))
                ).count()
                loc_forecast.append({
                    'time': hour.strftime('%H:%M'),
                    'current': booked or 0,
                    'predicted': booked + 2,  # simple prediction logic
                    'waitTime': max(5, booked // 10)
                })
            forecast_data.append({'name': loc, 'forecast': loc_forecast})

        return jsonify(forecast_data), 200

    except Exception as e:
        return jsonify({'error': f'Error fetching forecast: {str(e)}'}), 500

# -------------------- WAITING TIMES --------------------
@dashboard_bp.route('/waiting-times', methods=['GET'])
def get_current_waiting_times():
    try:
        locations = ['MainTemple', 'QueueArea', 'FoodHall']
        checked_in = Token.query.filter_by(status='checked-in').count()
        upcoming = Token.query.filter_by(status='upcoming').count()

        wait_times = []
        for loc in locations:
            wait_times.append({
                'name': loc,
                'current': checked_in if loc == 'MainTemple' else upcoming if loc == 'QueueArea' else 0,
                'predicted': upcoming,
                'waitTime': max(5, checked_in // 10) if loc == 'MainTemple' else max(5, upcoming // 15) if loc == 'QueueArea' else 10
            })

        return jsonify(wait_times), 200

    except Exception as e:
        return jsonify({'error': f'Error fetching waiting times: {str(e)}'}), 500

# -------------------- RECENT TOKENS --------------------
@dashboard_bp.route('/recent-tokens', methods=['GET'])
@login_required
def get_recent_tokens():
    try:
        recent_tokens = Token.query.order_by(Token.created_at.desc()).limit(20).all()
        tokens_data = []

        for token in recent_tokens:
            token_dict = token.to_dict()
            if token.user:
                token_dict['userName'] = token.user.name
                token_dict['userPhone'] = token.user.phone
            tokens_data.append(token_dict)

        return jsonify({'success': True, 'tokens': tokens_data, 'count': len(tokens_data)}), 200

    except Exception as e:
        return jsonify({'success': False, 'message': f'Error fetching recent tokens: {str(e)}'}), 500

# -------------------- DASHBOARD STATS (NEW REAL-TIME ENDPOINT) --------------------
@dashboard_bp.route('/dashboard-stats', methods=['GET'])
def get_dashboard_stats():
    """
    Real-time dashboard stats endpoint for Token Booked and Checked In counters
    Returns today's counts from database - resets daily at midnight
    Historical data is preserved in the database
    """
    try:
        # Get the start of today (midnight) in UTC
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        
        # Get today's token count only (tokens created from midnight today)
        tokens_booked_today = Token.query.filter(
            Token.created_at >= today_start
        ).count()
        
        # Get today's checked-in tokens count
        # Tokens that were checked in today (checked_in_at >= midnight today)
        tokens_checked_in_today = Token.query.filter(
            Token.status == 'checked-in',
            Token.checked_in_at >= today_start
        ).count()
        
        # Also count completed tokens (those that were checked in and completed today)
        tokens_completed_today = Token.query.filter(
            Token.status == 'completed',
            Token.checked_in_at >= today_start
        ).count()
        
        # Total checked in includes both currently checked-in and completed
        total_checked_in_today = tokens_checked_in_today + tokens_completed_today
        
        # For debugging/monitoring: also get total historical counts
        total_tokens_all_time = Token.query.count()
        total_checked_in_all_time = Token.query.filter(
            Token.status.in_(['checked-in', 'completed'])
        ).count()
        
        return jsonify({
            'tokens_booked': tokens_booked_today,  # Daily booked count that resets
            'tokens_checked_in': total_checked_in_today,  # Daily checked-in count that resets
            'tokens_currently_inside': tokens_checked_in_today,  # Currently inside (not completed)
            'tokens_completed_today': tokens_completed_today,  # Completed today
            'total_all_time': total_tokens_all_time,  # Historical total for reference
            'total_checked_in_all_time': total_checked_in_all_time,  # Historical checked-in total
            'date': today_start.date().isoformat(),  # Current date for clarity
            'timestamp': datetime.utcnow().isoformat()
        }), 200

    except Exception as e:
        return jsonify({
            'error': f'Error fetching dashboard stats: {str(e)}',
            'tokens_booked': 0,  # Fallback value
            'tokens_checked_in': 0,  # Fallback value
            'tokens_currently_inside': 0,
            'tokens_completed_today': 0,
            'total_all_time': 0,
            'total_checked_in_all_time': 0,
            'date': datetime.utcnow().date().isoformat(),
            'timestamp': datetime.utcnow().isoformat()
        }), 500

# -------------------- USER STATS --------------------
@dashboard_bp.route('/user-stats', methods=['GET'])
@login_required
def get_user_stats():
    try:
        total_users = User.query.count()
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        today_users = User.query.filter(User.created_at >= today_start).count()
        users_with_tokens = db.session.query(Token.user_id).distinct().count()
        total_tokens = Token.query.count()
        avg_tokens_per_user = round(total_tokens / total_users, 2) if total_users > 0 else 0

        return jsonify({
            'totalUsers': total_users,
            'todayUsers': today_users,
            'usersWithTokens': users_with_tokens,
            'avgTokensPerUser': avg_tokens_per_user,
            'timestamp': datetime.utcnow().isoformat()
        }), 200

    except Exception as e:
        return jsonify({'error': f'Error fetching user stats: {str(e)}'}), 500

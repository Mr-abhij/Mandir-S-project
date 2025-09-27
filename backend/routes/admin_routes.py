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

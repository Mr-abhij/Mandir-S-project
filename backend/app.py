"""
Main Flask application
Smart Pilgrim Queue Management System Backend
"""
import os
from flask import Flask, jsonify
from flask_cors import CORS
from flask_session import Session
from config import config
from models import db
from flask_migrate import Migrate  # ✅ Flask-Migrate import

# Initialize migrate globally
migrate = Migrate()

def create_app(config_name=None):
    """
    Application factory pattern
    Creates and configures the Flask app
    """
    app = Flask(__name__, static_folder='static', static_url_path='/static')
    
    # Load configuration
    config_name = config_name or os.environ.get('FLASK_ENV', 'development')
    app.config.from_object(config[config_name])
    
    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)  # ✅ Migrate initialized
    
    # Configure CORS
    CORS(app,
         origins=app.config['CORS_ORIGINS'],
         supports_credentials=True,
         allow_headers=['Content-Type', 'Authorization'],
         methods=['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'])
    
    # Configure sessions
    Session(app)
    
    # Register blueprints
    from routes.token_routes import token_bp
    from routes.admin_routes import admin_bp
    from routes.dashboard_routes import dashboard_bp
    
    app.register_blueprint(token_bp, url_prefix='/api')
    app.register_blueprint(admin_bp, url_prefix='/api')
    app.register_blueprint(dashboard_bp, url_prefix='/api')
    
    # Root endpoint
    @app.route('/')
    def index():
        return jsonify({
            'name': 'Smart Pilgrim Queue Management System',
            'version': '1.0.0',
            'status': 'running',
            'endpoints': {
                'pilgrim': {
                    'book_token': 'POST /api/book-token',
                    'my_tokens': 'GET /api/my-tokens?phone=xxx or GET /api/my-tokens/<phone>',
                    'check_in': 'POST /api/check-in/<token_id>',
                    'qr_checkin': 'GET /checkin/<token_id> (for QR code scanning)',
                    'complete': 'POST /api/complete/<token_id>'
                },
                'admin': {
                    'login': 'POST /api/login or POST /api/admin/login',
                    'logout': 'POST /api/logout',
                    'check_auth': 'GET /api/check-auth'
                },
                'dashboard': {
                    'dashboard_data': 'GET /api/dashboard-data (protected)',
                    'token_stats': 'GET /api/token-stats (protected)',
                    'crowd_status': 'GET /api/crowd-status',
                    'forecast': 'GET /api/forecast',
                    'waiting_times': 'GET /api/waiting-times',
                    'recent_tokens': 'GET /api/recent-tokens (protected)',
                    'user_stats': 'GET /api/user-stats (protected)'
                }
            }
        })
    
    # Health check endpoint
    @app.route('/health')
    def health():
        return jsonify({
            'status': 'healthy',
            'database': 'connected' if db.engine else 'disconnected'
        })
    
    # QR Code Check-in endpoint (GET method for direct QR scanning)
    @app.route('/checkin/<token_id>')
    def qr_checkin(token_id):
        """Handle QR code check-in when QR code is scanned"""
        from models import Token
        
        try:
            # Find token by QR code string
            token = Token.query.filter_by(qr_code=token_id).first()
            
            if not token:
                return jsonify({
                    'success': False, 
                    'message': 'Invalid token. Token not found.',
                    'error': 'TOKEN_NOT_FOUND'
                }), 404
            
            # Check if token is already checked in or completed
            if token.status == 'checked-in':
                return jsonify({
                    'success': True,
                    'message': 'Token already checked in.',
                    'status': token.status,
                    'checked_in_at': token.checked_in_at.isoformat() if token.checked_in_at else None,
                    'user_name': token.user.name if token.user else None
                }), 200
            
            if token.status == 'completed':
                return jsonify({
                    'success': True,
                    'message': 'Token already completed.',
                    'status': token.status,
                    'completed_at': token.completed_at.isoformat() if token.completed_at else None,
                    'user_name': token.user.name if token.user else None
                }), 200
            
            # Check in the token
            if token.status == 'upcoming':
                token.check_in()
                db.session.commit()
                
                return jsonify({
                    'success': True,
                    'message': f'Welcome! Token checked in successfully for {token.user.name if token.user else "pilgrim"}.',
                    'token_id': token_id,
                    'user_name': token.user.name if token.user else None,
                    'user_phone': token.user.phone if token.user else None,
                    'slot_time': token.slot_time.isoformat() if token.slot_time else None,
                    'checked_in_at': token.checked_in_at.isoformat() if token.checked_in_at else None,
                    'status': token.status
                }), 200
            
            # Handle unexpected status
            return jsonify({
                'success': False,
                'message': f'Token cannot be checked in. Current status: {token.status}',
                'error': 'INVALID_STATUS'
            }), 400
            
        except Exception as e:
            db.session.rollback()
            return jsonify({
                'success': False, 
                'message': 'An error occurred during check-in.',
                'error': str(e)
            }), 500
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({'error': 'Not found', 'message': 'The requested resource was not found'}), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        db.session.rollback()
        return jsonify({'error': 'Internal server error', 'message': 'An unexpected error occurred'}), 500
    
    @app.errorhandler(403)
    def forbidden(error):
        return jsonify({'error': 'Forbidden', 'message': 'You do not have permission to access this resource'}), 403
    
    # ✅ Optional: create tables if they don't exist (first run)
    with app.app_context():
        try:
            db.create_all()
            print("✅ Database tables created successfully")
        except Exception as e:
            print(f"❌ Error creating database tables: {e}")
    
    return app

# Create app instance
app = create_app()

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_ENV', 'development') == 'development'
    
    print(f"""
    🛕 Smart Pilgrim Queue Management System
    =========================================
    Backend server starting...
    URL: http://localhost:{port}
    Mode: {'Development' if debug else 'Production'}
    
    Default Admin Credentials:
    Username: admin
    Password: temple123
    
    Press CTRL+C to quit
    """)
    
    app.run(host='0.0.0.0', port=port, debug=debug)

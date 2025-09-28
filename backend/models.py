"""
Database models for Pilgrim Queue Management System
Defines SQLAlchemy models for User, Token, and Admin tables
"""
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash
import random
import string
import qrcode
from PIL import Image
import base64
import io
import os

db = SQLAlchemy()

class User(db.Model):
    """User model for pilgrims"""
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(15), nullable=False, index=True)
    email = db.Column(db.String(120), nullable=True, index=True)  # Optional email field
    id_proof = db.Column(db.String(50), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationship
    tokens = db.relationship('Token', backref='user', lazy='dynamic')
    
    def to_dict(self):
        """Convert user object to dictionary"""
        return {
            'id': self.id,
            'name': self.name,
            'phone': self.phone,
            'email': self.email,
            'id_proof': self.id_proof,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
    
    def __repr__(self):
        return f'<User {self.name}>'

class Token(db.Model):
    """Token model for darshan bookings"""
    __tablename__ = 'tokens'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    slot_time = db.Column(db.DateTime, nullable=False)
    status = db.Column(db.Enum('upcoming', 'checked-in', 'completed'), 
                      default='upcoming', nullable=False)
    qr_code = db.Column(db.String(100), unique=True, nullable=False)
    member_count = db.Column(db.Integer, default=1, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)  # Added index for daily filtering
    checked_in_at = db.Column(db.DateTime, nullable=True)
    completed_at = db.Column(db.DateTime, nullable=True)
    
    def generate_qr_code(self):
        """Generate a unique QR code string and create scannable QR image with full URL"""
        # Generate unique token ID
        prefix = "PILGRIM"
        random_string = ''.join(random.choices(string.ascii_uppercase + string.digits, k=10))
        token_id = f"{prefix}_{random_string}_{self.id if self.id else 'NEW'}"
        
        # Create full URL for QR code
        base_url = "http://localhost:5000"  # You can make this configurable via environment variable
        qr_url = f"{base_url}/checkin/{token_id}"
        
        # Create QR code instance with optimal settings for scanning
        qr = qrcode.QRCode(
            version=1,  # Controls size (1 is smallest)
            error_correction=qrcode.constants.ERROR_CORRECT_M,  # Medium error correction
            box_size=10,  # Size of each box in pixels
            border=4,  # Border size in boxes
        )
        
        # Add URL data to QR code instead of just token ID
        qr.add_data(qr_url)
        qr.make(fit=True)
        
        # Create black and white image
        qr_image = qr.make_image(
            fill_color="black",  # QR code color
            back_color="white"   # Background color
        )
        
        # Ensure static directory exists
        static_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static', 'qrs')
        os.makedirs(static_dir, exist_ok=True)
        
        # Save PNG file
        file_name = f"{token_id}.png"
        file_path = os.path.join(static_dir, file_name)
        qr_image.save(file_path, 'PNG')
        
        # Return the token ID (which is used to reference the QR code)
        return token_id
    
    def get_qr_data(self):
        """Get QR code data including URL and base64 encoded image"""
        if not self.qr_code:
            return None
        
        # Generate file paths
        file_name = f"{self.qr_code}.png"
        static_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static', 'qrs')
        file_path = os.path.join(static_dir, file_name)
        
        # Check if file exists
        if not os.path.exists(file_path):
            # Regenerate QR code if file doesn't exist
            self.generate_qr_code()
        
        # Read image and convert to base64
        try:
            with open(file_path, 'rb') as img_file:
                img_data = img_file.read()
                base64_string = base64.b64encode(img_data).decode('utf-8')
                
            return {
                "qr_url": f"/static/qrs/{file_name}",
                "qr_base64": f"data:image/png;base64,{base64_string}"
            }
        except Exception as e:
            print(f"Error reading QR code file: {e}")
            return None
    
    def to_dict(self):
        """Convert token object to dictionary"""
        return {
            'id': self.id,
            'user_id': self.user_id,
            'slot_time': self.slot_time.isoformat() if self.slot_time else None,
            'status': self.status,
            'qr_code': self.qr_code,
            'member_count': self.member_count,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'checked_in_at': self.checked_in_at.isoformat() if self.checked_in_at else None,
            'completed_at': self.completed_at.isoformat() if self.completed_at else None,
            'user_name': self.user.name if self.user else None,
            'user_phone': self.user.phone if self.user else None
        }
    
    def check_in(self):
        """Mark token as checked-in"""
        self.status = 'checked-in'
        self.checked_in_at = datetime.utcnow()
        
    def complete(self):
        """Mark token as completed"""
        self.status = 'completed'
        self.completed_at = datetime.utcnow()
    
    def __repr__(self):
        return f'<Token {self.qr_code}>'

class Admin(db.Model):
    """Admin model for temple authorities"""
    __tablename__ = 'admins'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    last_login = db.Column(db.DateTime, nullable=True)
    
    def set_password(self, password):
        """Hash and set password"""
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        """Check if provided password matches hash"""
        return check_password_hash(self.password_hash, password)
    
    def update_last_login(self):
        """Update last login timestamp"""
        self.last_login = datetime.utcnow()
    
    def to_dict(self):
        """Convert admin object to dictionary (without password)"""
        return {
            'id': self.id,
            'username': self.username,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'last_login': self.last_login.isoformat() if self.last_login else None
        }
    
    def __repr__(self):
        return f'<Admin {self.username}>'
"""
Database initialization script
Creates tables and seeds initial data
"""
import os
import sys
from app import create_app
from models import db, Admin, User, Token
from utils.mock_data import generate_sample_tokens

def init_database():
    """
    Initialize database with tables and seed data
    """
    # Create app with context
    app = create_app('development')
    
    with app.app_context():
        try:
            print("🔧 Initializing database...")
            
            # Drop all tables (for fresh start - remove in production)
            print("📦 Dropping existing tables...")
            db.drop_all()
            
            # Create all tables
            print("📦 Creating database tables...")
            db.create_all()
            
            # Check if admin exists
            admin = Admin.query.filter_by(username='admin').first()
            
            if not admin:
                # Create default admin user
                print("👤 Creating default admin user...")
                admin = Admin(username='admin')
                admin.set_password('temple123')
                db.session.add(admin)
                db.session.commit()
                print("✅ Admin user created successfully")
                print("   Username: admin")
                print("   Password: temple123")
            else:
                print("ℹ️  Admin user already exists")
            
            # Ask if user wants to generate sample data
            response = input("\n📊 Do you want to generate sample data? (y/n): ").lower()
            
            if response == 'y':
                print("🎲 Generating sample tokens...")
                tokens = generate_sample_tokens(db, num_tokens=20)
                print(f"✅ Generated {len(tokens)} sample tokens")
            
            print("\n✨ Database initialization complete!")
            print("\n📋 Database Summary:")
            print(f"   Total Users: {User.query.count()}")
            print(f"   Total Tokens: {Token.query.count()}")
            print(f"   Total Admins: {Admin.query.count()}")
            
            return True
            
        except Exception as e:
            print(f"❌ Error initializing database: {e}")
            db.session.rollback()
            return False

def check_mysql_connection():
    """
    Check if MySQL server is accessible
    """
    try:
        import pymysql
        from config import Config
        
        print("🔍 Checking MySQL connection...")
        
        connection = pymysql.connect(
            host=Config.MYSQL_HOST,
            user=Config.MYSQL_USER,
            password=Config.MYSQL_PASSWORD,
            charset='utf8mb4',
            cursorclass=pymysql.cursors.DictCursor
        )
        
        with connection.cursor() as cursor:
            # Create database if it doesn't exist
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS {Config.MYSQL_DB}")
            print(f"✅ Database '{Config.MYSQL_DB}' is ready")
        
        connection.close()
        return True
        
    except Exception as e:
        print(f"❌ MySQL connection error: {e}")
        print("\n⚠️  Please ensure:")
        print("   1. MySQL server is running")
        print("   2. Credentials in config.py are correct")
        print("   3. MySQL user has necessary permissions")
        return False

if __name__ == '__main__':
    print("""
    🛕 Smart Pilgrim Queue Management System
    ========================================
    Database Initialization Script
    """)
    
    # Check MySQL connection first
    if check_mysql_connection():
        # Initialize database
        if init_database():
            print("\n🚀 You can now run the Flask application:")
            print("   cd backend")
            print("   python app.py")
    else:
        sys.exit(1)
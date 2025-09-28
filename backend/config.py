# """
# Configuration file for Flask application
# Contains database settings and Flask configurations
# """
# import os
# from datetime import timedelta

# class Config:
#     """Base configuration"""
#     # Flask settings
#     SECRET_KEY = os.environ.get('SECRET_KEY') or 'temple-pilgrim-secret-key-2024'
#     DEBUG = True
    
#     # Session configuration
#     SESSION_TYPE = 'filesystem'
#     SESSION_PERMANENT = False
#     PERMANENT_SESSION_LIFETIME = timedelta(hours=1)
#     SESSION_COOKIE_HTTPONLY = True
#     SESSION_COOKIE_SAMESITE = 'Lax'
    
#     # MySQL Database configuration
#     MYSQL_HOST = os.environ.get('MYSQL_HOST') or 'localhost'
#     MYSQL_USER = os.environ.get('MYSQL_USER') or 'root'
#     MYSQL_PASSWORD = os.environ.get('MYSQL_PASSWORD') or 'tiger'
#     MYSQL_DB = os.environ.get('MYSQL_DB') or 'pilgrim_queue_db'
#     MYSQL_PORT = os.environ.get('MYSQL_PORT') or 3306
    
#     # SQLAlchemy configuration
#     SQLALCHEMY_DATABASE_URI = f'mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DB}'
#     SQLALCHEMY_TRACK_MODIFICATIONS = False
#     SQLALCHEMY_ECHO = False  # Set to True for SQL query logging
    
#     # CORS settings
#     CORS_ORIGINS = ['http://localhost:8080', 'http://localhost:3000', 'http://127.0.0.1:8080']
    
#     # Application settings
#     ITEMS_PER_PAGE = 20
#     MAX_TOKENS_PER_SLOT = 50
    
# class DevelopmentConfig(Config):
#     """Development configuration"""
#     DEBUG = True
#     SQLALCHEMY_ECHO = True
    
# class ProductionConfig(Config):
#     """Production configuration"""
#     DEBUG = False
#     SQLALCHEMY_ECHO = False
#     SESSION_COOKIE_SECURE = True  # Enable for HTTPS
    
# config = {
#     'development': DevelopmentConfig,
#     'production': ProductionConfig,
#     'default': DevelopmentConfig
# }

"""
Configuration file for Flask application
Contains database settings and Flask configurations
"""
import os
from datetime import timedelta

class Config:
    """Base configuration"""
    # Flask settings
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'temple-pilgrim-secret-key-2024'
    DEBUG = True
    
    # Session configuration
    SESSION_TYPE = 'filesystem'
    SESSION_PERMANENT = False
    PERMANENT_SESSION_LIFETIME = timedelta(hours=1)
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = 'Lax'
    
    # MySQL Database configuration
    MYSQL_HOST = os.environ.get('MYSQL_HOST') or 'localhost'
    MYSQL_USER = os.environ.get('MYSQL_USER') or 'root'
    MYSQL_PASSWORD = os.environ.get('MYSQL_PASSWORD') or 'tiger'
    MYSQL_DB = os.environ.get('MYSQL_DB') or 'pilgrim_queue_db'
    MYSQL_PORT = os.environ.get('MYSQL_PORT') or 3306
    
    # SQLAlchemy configuration - Using SQLite for development
    # SQLALCHEMY_DATABASE_URI = f'mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DB}'
    SQLALCHEMY_DATABASE_URI = 'sqlite:///pilgrim_queue.db'  # SQLite for development
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ECHO = False  # Set to True for SQL query logging
    
    # CORS settings
    # Allow all origins for development. In production, specify only your frontend URL.
    CORS_ORIGINS = ['http://localhost:5173', 'http://localhost:8080', 'http://localhost:3000', 
                    'http://127.0.0.1:5173', 'http://127.0.0.1:8080', 
                    'http://10.121.87.216:8080', '*']  # '*' allows all origins
    
    # Application settings
    ITEMS_PER_PAGE = 20
    MAX_TOKENS_PER_SLOT = 50
    
class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True
    SQLALCHEMY_ECHO = True
    
class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    SQLALCHEMY_ECHO = False
    SESSION_COOKIE_SECURE = True  # Enable for HTTPS
    # Limit CORS in production to only your frontend domain
    CORS_ORIGINS = ['https://your-production-frontend.com']

config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}

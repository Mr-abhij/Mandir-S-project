from app import app
from models import db, Token, User

with app.app_context():
    try:
        # Test database connection
        token_count = Token.query.count()
        user_count = User.query.count()
        print(f"Database connected successfully!")
        print(f"Total tokens in database: {token_count}")
        print(f"Total users in database: {user_count}")
    except Exception as e:
        print(f"Database error: {e}")
from app import app
from models import db, Token, User
from datetime import datetime, timedelta

with app.app_context():
    try:
        # Test token creation
        print("Testing token booking...")
        
        # Create or find a test user
        test_phone = "+919876543210"
        test_user = User.query.filter_by(phone=test_phone).first()
        if not test_user:
            test_user = User(name="Test User", phone=test_phone, id_proof="TEST123")
            db.session.add(test_user)
            db.session.flush()
            print(f"Created test user with ID: {test_user.id}")
        else:
            print(f"Found existing user with ID: {test_user.id}")
        
        # Create a new token
        slot_time = datetime.utcnow() + timedelta(hours=2)
        token = Token(user_id=test_user.id, slot_time=slot_time, status='upcoming', qr_code='')
        db.session.add(token)
        db.session.flush()
        print(f"Created token with ID: {token.id}")
        
        # Generate QR code
        print("Generating QR code...")
        token_id = token.generate_qr_code()
        print(f"Generated QR code: {token_id}")
        token.qr_code = token_id
        
        # Get QR data
        print("Getting QR data...")
        qr_data = token.get_qr_data()
        if qr_data:
            print("QR data retrieved successfully")
            print(f"QR URL: {qr_data.get('qr_url')}")
        else:
            print("Failed to get QR data")
        
        # Commit the changes
        db.session.commit()
        print("Token booked successfully!")
        
        # Verify the token count
        total_tokens = Token.query.count()
        print(f"Total tokens in database: {total_tokens}")
        
    except Exception as e:
        print(f"Error during token booking: {e}")
        import traceback
        traceback.print_exc()
        db.session.rollback()
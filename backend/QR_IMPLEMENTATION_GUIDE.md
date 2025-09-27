# QR Code Implementation Guide

## Overview
This implementation updates the Smart Pilgrim Queue Management System to generate QR codes with full URLs instead of just token IDs. When scanned, these QR codes automatically trigger a check-in process.

## Key Changes Made

### 1. Updated QR Code Generation (`models.py`)

```python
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
    
    # ... rest of the image generation code remains the same
```

**Key Changes:**
- QR code now contains full URL: `http://localhost:5000/checkin/<tokenId>`
- Instead of just storing the token ID string, the QR embeds the complete endpoint URL
- When scanned, the QR reader will directly access the check-in URL

### 2. New QR Check-in Endpoint (`app.py`)

```python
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
```

**Key Features:**
- **GET endpoint**: `/checkin/<token_id>` (no `/api` prefix)
- **Automatic check-in**: Marks token as "checked-in" in database
- **Error handling**: Returns proper messages for invalid/duplicate tokens
- **Status aware**: Handles already checked-in or completed tokens gracefully
- **User-friendly responses**: Returns welcome message with user details

### 3. Updated Existing Check-in Endpoint (`routes/token_routes.py`)

```python
@token_bp.route('/check-in/<token_id>', methods=['POST'])
def check_in_token(token_id):
    try:
        # Try to find token by QR code string first
        token = Token.query.filter_by(qr_code=token_id).first()
        
        # If not found by QR code, try the old numeric ID method for backward compatibility
        if not token:
            try:
                numeric_id = int(token_id.lstrip('T'))
                token = Token.query.get(numeric_id)
            except ValueError:
                # If it's not a numeric ID either, it's invalid
                pass
        
        if not token:
            return jsonify({'success': False, 'message': 'Token not found'}), 404

        if token.status != 'upcoming':
            return jsonify({'success': False, 'message': f'Token cannot be checked in. Current status: {token.status}'}), 400

        token.check_in()
        db.session.commit()
        return jsonify({'success': True, 'message': 'Token checked in', 'token': token.to_dict()}), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': f'Error checking in token: {str(e)}'}), 500
```

**Key Features:**
- **Backward compatibility**: Still works with old numeric token IDs
- **QR code support**: Now accepts QR code strings as token identifiers
- **Dual lookup**: Tries QR code first, falls back to numeric ID

## How It Works

### 1. Token Creation Flow
1. User books a token via `POST /api/book-token`
2. System generates unique token ID (e.g., `PILGRIM_ABC123XYZ_42`)
3. QR code is created containing full URL: `http://localhost:5000/checkin/PILGRIM_ABC123XYZ_42`
4. QR image is saved and returned to user

### 2. QR Code Scanning Flow
1. User scans QR code with any QR scanner app
2. Scanner opens the URL: `http://localhost:5000/checkin/PILGRIM_ABC123XYZ_42`
3. Backend automatically processes the check-in:
   - Finds token by QR code string
   - Updates status from 'upcoming' to 'checked-in'
   - Records check-in timestamp
   - Returns success/error response

### 3. Error Handling
- **Invalid token**: Returns 404 with error message
- **Already checked in**: Returns 200 with current status
- **Already completed**: Returns 200 with completion info
- **Database errors**: Returns 500 with error details

## API Endpoints

### New Endpoint
- **GET** `/checkin/<token_id>`
  - Purpose: QR code scanning endpoint
  - Automatically checks in valid tokens
  - Returns JSON response with status

### Updated Endpoints
- **POST** `/api/check-in/<token_id>` 
  - Now supports both QR code strings and numeric IDs
  - Maintains backward compatibility

### Existing Endpoints (unchanged)
- **POST** `/api/book-token` - Create new token
- **GET** `/api/my-tokens?phone=xxx` - Get user tokens
- **POST** `/api/complete/<token_id>` - Mark token as completed

## Testing

Use the provided test script:

```bash
cd backend
python test_qr_checkin.py
```

Or test manually:
1. Book a token: `POST http://localhost:5000/api/book-token`
2. Extract token_id from response
3. Test QR endpoint: `GET http://localhost:5000/checkin/{token_id}`

## Configuration

To make the base URL configurable, add to your environment variables:
```python
# In models.py, replace hardcoded URL with:
base_url = os.environ.get('BASE_URL', 'http://localhost:5000')
qr_url = f"{base_url}/checkin/{token_id}"
```

## Benefits

1. **Seamless UX**: Users just scan QR, no manual entry needed
2. **Automatic processing**: No need for staff to manually check in tokens
3. **Real-time updates**: Database is updated immediately upon scan
4. **Error handling**: Clear messages for invalid/duplicate scans
5. **Backward compatibility**: Old API endpoints still work
6. **Security**: QR codes contain unpredictable token strings

## Next Steps

Consider these enhancements:
1. Add HTTPS support for production
2. Implement rate limiting for check-in endpoints
3. Add logging for audit trails
4. Create dashboard for real-time check-in monitoring
5. Add mobile app integration for better UX
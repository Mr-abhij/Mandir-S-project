"""
Token routes for Pilgrim Darshan Booking
Handles token creation, retrieval, check-in, and completion
"""

from flask import Blueprint, request, jsonify
from models import db, User, Token
from datetime import datetime
import re
import sys
import os

# Add utils to path for Email service
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'utils'))
from email_service import send_booking_email

token_bp = Blueprint('token', __name__)

# -------------------------
# Helper: Normalize phone number
# -------------------------
def normalize_phone(phone: str) -> str:
    phone = phone.strip()
    digits = re.sub(r'\D', '', phone)  # remove non-digit chars
    if len(digits) == 10:
        return '+91' + digits
    elif len(digits) == 12 and digits.startswith('91'):
        return '+' + digits
    elif digits.startswith('+91') and len(digits) == 13:
        return digits
    else:
        return '+91' + digits[-10:]

# -------------------------
# Book a new token
# -------------------------
@token_bp.route('/book-token', methods=['POST'])
def book_token():
    try:
        data = request.get_json()
        required_fields = ['name', 'phone', 'idProof', 'slotTime', 'memberCount']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'success': False, 'message': f'Missing required field: {field}'}), 400

        name = data['name'].strip()
        phone = normalize_phone(data['phone'])
        email = data.get('email', '').strip() if data.get('email') else None  # Optional email
        id_proof = data['idProof'].strip()
        slot_time_str = data['slotTime'].strip()
        member_count = int(data.get('memberCount', 1))

        # Check if user exists
        user = User.query.filter_by(phone=phone).first()
        if not user:
            user = User(name=name, phone=phone, email=email, id_proof=id_proof)
            db.session.add(user)
            db.session.flush()  # ensure user.id is available
        else:
            # Update email if provided and different
            if email and user.email != email:
                user.email = email

        # Parse slot time
        try:
            slot_time = datetime.fromisoformat(slot_time_str.replace('Z', '+00:00'))
        except ValueError:
            return jsonify({'success': False, 'message': 'Invalid slot time format'}), 400

        # Create token
        token = Token(user_id=user.id, slot_time=slot_time, status='upcoming', qr_code='', member_count=member_count)
        db.session.add(token)
        db.session.flush()

        # Generate QR code
        token_id = token.generate_qr_code()
        token.qr_code = token_id
        db.session.commit()

        # Send Email notification (if email provided)
        email_sent = False
        if email:  # Only send email if email address is provided
            try:
                qr_data = token.get_qr_data()
                qr_base64 = None
                if qr_data and qr_data.get('qr_base64'):
                    # Extract just the base64 part without the data:image/png;base64, prefix
                    qr_base64 = qr_data['qr_base64'].split(',')[1] if ',' in qr_data['qr_base64'] else qr_data['qr_base64']
                
                email_sent = send_booking_email(
                    email=email,
                    name=name,
                    token_number=token_id,
                    slot_time=slot_time_str,
                    member_count=member_count,
                    qr_base64=qr_base64
                )
            except Exception as email_error:
                print(f"⚠️ Email sending failed: {email_error}")
                # Don't fail the booking if email fails

        qr_data = token.get_qr_data()
        
        # Create response message based on email status
        if email:
            email_message = "Email confirmation sent to your email." if email_sent else "Email notification could not be sent, but your booking is confirmed."
        else:
            email_message = "No email provided - you can view your booking details below."
        
        return jsonify({
            'success': True,
            'token_id': token_id,
            'qr_url': qr_data.get('qr_url') if qr_data else None,
            'qr_base64': qr_data.get('qr_base64') if qr_data else None,
            'email_sent': email_sent,
            'message': f'Token booked successfully! {email_message}'
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': f'Error booking token: {str(e)}'}), 500


# -------------------------
# Get tokens by phone (query param)
# -------------------------
@token_bp.route('/my-tokens', methods=['GET'])
def get_my_tokens():
    try:
        phone = request.args.get('phone')
        if not phone:
            return jsonify({'success': False, 'message': 'Phone number is required'}), 400

        phone = normalize_phone(phone)
        user = User.query.filter_by(phone=phone).first()
        if not user:
            return jsonify({'success': True, 'tokens': [], 'message': 'No tokens found'}), 200

        tokens = Token.query.filter_by(user_id=user.id).order_by(Token.slot_time.desc()).all()
        return jsonify({
            'success': True,
            'tokens': [t.to_dict() for t in tokens],
            'message': f'Found {len(tokens)} tokens'
        }), 200

    except Exception as e:
        return jsonify({'success': False, 'message': f'Error fetching tokens: {str(e)}'}), 500


# -------------------------
# Get tokens by phone (URL param)
# -------------------------
@token_bp.route('/my-tokens/<phone>', methods=['GET'])
def get_my_tokens_alt(phone):
    try:
        phone = normalize_phone(phone)
        user = User.query.filter_by(phone=phone).first()
        if not user:
            return jsonify([]), 200

        tokens = Token.query.filter_by(user_id=user.id).order_by(Token.slot_time.desc()).all()
        return jsonify([{
            'id': f'T{token.id:03d}',
            'userId': f'U{user.id:03d}',
            'slotTime': token.slot_time.isoformat() + 'Z',
            'status': token.status,
            'qrCode': token.qr_code,
            'createdAt': token.created_at.isoformat() + 'Z' if token.created_at else None
        } for token in tokens]), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500


# -------------------------
# Check-in token
# -------------------------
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

        # Check if token is already checked in
        if token.status == 'checked-in':
            return jsonify({
                'success': False, 
                'message': 'Already checked in',
                'already_checked_in': True,
                'token': token.to_dict()
            }), 200  # Return 200 since this is not an error, just a state notification
        
        # Check if token is completed
        if token.status == 'completed':
            return jsonify({
                'success': False,
                'message': 'Token has already been completed',
                'token': token.to_dict()
            }), 400
        
        # Check if token status is upcoming (ready to check in)
        if token.status != 'upcoming':
            return jsonify({
                'success': False,
                'message': f'Token cannot be checked in. Current status: {token.status}',
                'token': token.to_dict()
            }), 400

        # Perform the check-in
        token.check_in()
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Token successfully checked in',
            'newly_checked_in': True,
            'token': token.to_dict()
        }), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': f'Error checking in token: {str(e)}'}), 500


# -------------------------
# Complete token
# -------------------------
@token_bp.route('/complete/<token_id>', methods=['POST'])
def complete_token(token_id):
    try:
        token_id = int(token_id.lstrip('T'))
        token = Token.query.get(token_id)
        if not token:
            return jsonify({'success': False, 'message': 'Token not found'}), 404

        if token.status == 'completed':
            return jsonify({'success': False, 'message': 'Token already completed'}), 400

        token.complete()
        db.session.commit()
        return jsonify({'success': True, 'message': 'Token completed', 'token': token.to_dict()}), 200

    except ValueError:
        return jsonify({'success': False, 'message': 'Invalid token ID format'}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': f'Error completing token: {str(e)}'}), 500

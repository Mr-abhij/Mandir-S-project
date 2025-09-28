# 📧 Email Notification Setup Guide - MandirSarthi

## Overview

MandirSarthi now uses **email notifications** instead of SMS for booking confirmations. This provides a **free, reliable, and feature-rich** communication channel for pilgrims.

## ✨ Features

### 🎯 Email Notifications Include:
- **Beautiful HTML emails** with temple branding
- **QR code attachment** embedded in email
- **Booking confirmation** with all details
- **Check-in notifications**
- **Queue status updates**
- **Estimated darshan times**

### 🆓 Benefits Over SMS:
- **100% Free** - No SMS charges or API costs
- **Rich Content** - HTML formatting, images, QR codes
- **Reliable Delivery** - Gmail SMTP infrastructure
- **Better User Experience** - Professional email templates
- **No Character Limits** - Complete booking details

## 🔧 Setup Instructions

### Step 1: Gmail Account Setup

1. **Enable 2-Factor Authentication**
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable 2-Step Verification

2. **Generate App Password**
   - Go to Google Account > Security > App passwords
   - Select "Mail" and "Other (custom name)"
   - Enter "MandirSarthi" as the app name
   - Copy the 16-character app password

### Step 2: Environment Configuration

1. **Copy the example environment file:**
   ```bash
   cp backend/.env.example backend/.env
   ```

2. **Update the email configuration in `.env`:**
   ```env
   # Email Configuration (Gmail SMTP - Free)
   SENDER_EMAIL=your-gmail-address@gmail.com
   SENDER_APP_PASSWORD=your-16-character-app-password
   SENDER_NAME=MandirSarthi Team

   # Email Demo Mode (set to 'false' for live email sending)
   EMAIL_DEMO_MODE=false
   ```

### Step 3: Test Configuration

1. **Start the backend server:**
   ```bash
   cd backend
   python app.py
   ```

2. **Book a test token** with an email address
3. **Check your email** for the confirmation

## 📧 Email Templates

### Booking Confirmation Email
- **Subject**: 🕉️ Darshan Booking Confirmed - Token [TOKEN_NUMBER]
- **Content**: 
  - Personalized greeting
  - Token details (number, members, estimated time)
  - QR code image embedded
  - Important instructions
  - Temple branding and colors

### Check-in Confirmation Email
- **Subject**: ✅ Check-in Successful - Token [TOKEN_NUMBER]
- **Content**:
  - Check-in confirmation
  - Current status
  - Queue guidance

### Queue Update Email
- **Subject**: ⏰ Queue Update - MandirSarthi
- **Content**:
  - Current wait time
  - Queue position (if available)
  - Patience message

## 🔄 Migration from SMS

### Changes Made:

1. **Backend Changes:**
   - `utils/sms_service.py` → `utils/email_service.py`
   - Updated `routes/token_routes.py` to use email service
   - Added email field to User model
   - Updated requirements.txt (removed Twilio dependency)

2. **Frontend Changes:**
   - Added email field to booking form (optional)
   - Updated success messages to reflect email notifications
   - Enhanced user feedback for email status

3. **Database Changes:**
   - Added `email` column to `users` table (optional field)

### Backward Compatibility:
- **Email is optional** - users can still book without providing email
- **Phone numbers still required** for user identification
- **Existing bookings unaffected**

## 🚀 Demo Mode

For development and testing, the system includes a **demo mode**:

```env
EMAIL_DEMO_MODE=true
```

In demo mode:
- Emails are **logged to console** instead of being sent
- No actual email delivery occurs
- Perfect for development and testing
- All email content is visible in server logs

## 🛠️ Troubleshooting

### Common Issues:

1. **"Authentication failed" error:**
   - Ensure 2FA is enabled on Gmail account
   - Use App Password, not regular Gmail password
   - Check SENDER_EMAIL and SENDER_APP_PASSWORD in .env

2. **"SMTP connection failed" error:**
   - Check internet connection
   - Verify Gmail SMTP settings
   - Ensure port 587 is not blocked

3. **Emails not received:**
   - Check spam/junk folder
   - Verify recipient email address
   - Check Gmail sending limits (500 emails/day for free accounts)

4. **QR code not showing in email:**
   - Check if QR code generation is working
   - Verify base64 encoding in email service
   - Test with different email clients

### Debug Steps:

1. **Enable demo mode** to see email content in logs
2. **Check server logs** for detailed error messages
3. **Test SMTP connection** using the email service test method
4. **Verify environment variables** are loaded correctly

## 📊 Email Service Monitoring

The email service includes comprehensive logging:

```python
# Success
✅ Email sent successfully to user@example.com

# Demo Mode
📧 DEMO EMAIL SENT
==================
To: user@example.com
Subject: 🕉️ Darshan Booking Confirmed - Token PILGRIM_ABC123_001
Type: Booking Confirmation
Content: [Full email content]
==================

# Errors
❌ Failed to send email to user@example.com: [Error details]
```

## 🔒 Security Considerations

1. **App Passwords**: Never share your Gmail app password
2. **Environment Variables**: Keep .env file secure and never commit to version control
3. **Email Content**: Sensitive information is handled securely
4. **Rate Limiting**: Gmail has daily sending limits (500 emails/day for free accounts)

## 📈 Future Enhancements

Potential improvements for the email system:

1. **Email Templates**: More customizable HTML templates
2. **Attachment Support**: PDF tickets, calendar events
3. **Multi-language**: Email content in multiple languages
4. **Email Analytics**: Delivery and open rate tracking
5. **Alternative Providers**: Support for other email services (SendGrid, Mailgun)

## 🎯 Usage Examples

### Booking with Email:
```json
{
  "name": "Rajesh Kumar",
  "phone": "+919876543210",
  "email": "rajesh@example.com",
  "idProof": "ABCD1234EFGH",
  "slotTime": "2024-01-15T10:00:00Z",
  "memberCount": 2
}
```

### Booking without Email (still works):
```json
{
  "name": "Priya Sharma",
  "phone": "+919876543211",
  "idProof": "WXYZ5678IJKL",
  "slotTime": "2024-01-15T11:00:00Z",
  "memberCount": 1
}
```

## 📞 Support

For email setup issues:
1. Check this documentation first
2. Review server logs for error details
3. Test with demo mode enabled
4. Verify Gmail account settings

---

**🕉️ MandirSarthi Team**  
*Smart Pilgrim Management System*

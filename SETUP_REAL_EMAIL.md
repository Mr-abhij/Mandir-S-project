# 🔧 Setup Real Email Sending - MandirSarthi

## Step 1: Gmail Account Setup

1. **Enable 2-Factor Authentication**:
   - Go to: https://myaccount.google.com/security
   - Enable "2-Step Verification"

2. **Generate App Password**:
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (custom name)"
   - Enter "MandirSarthi" as app name
   - Copy the 16-character app password

## Step 2: Update .env File

Edit the file: `backend/.env`

Replace these lines:
```env
SENDER_EMAIL=your-gmail-address@gmail.com
SENDER_APP_PASSWORD=your-16-character-app-password
EMAIL_DEMO_MODE=true
```

With your actual details:
```env
SENDER_EMAIL=youremail@gmail.com
SENDER_APP_PASSWORD=abcd efgh ijkl mnop
EMAIL_DEMO_MODE=false
```

## Step 3: Restart Backend Server

1. Stop the current backend server (Ctrl+C)
2. Restart it: `python app.py`

## Step 4: Test Real Email

1. Book a token with a real email address
2. Check your email inbox for the confirmation
3. The email will include:
   - Professional HTML template
   - Embedded QR code
   - Booking details
   - Temple branding

## Example .env Configuration

```env
# Email Configuration (Gmail SMTP - Free)
SENDER_EMAIL=mandirsarthi@gmail.com
SENDER_APP_PASSWORD=abcd efgh ijkl mnop
SENDER_NAME=MandirSarthi Team

# Email Demo Mode (set to 'false' to enable real email sending)
EMAIL_DEMO_MODE=false
```

## Troubleshooting

1. **"Authentication failed"**: Check app password is correct
2. **"SMTP connection failed"**: Check internet connection
3. **Emails not received**: Check spam folder
4. **"Less secure app"**: Use App Password, not regular password

## Security Notes

- Never share your app password
- Keep .env file secure
- Don't commit .env to version control
- Gmail free accounts: 500 emails/day limit

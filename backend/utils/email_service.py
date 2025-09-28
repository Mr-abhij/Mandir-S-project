"""
Email Notification Service for MandirSarthi
Sends booking confirmations and updates to pilgrims via email
"""

import os
import logging
import smtplib
from datetime import datetime, timedelta
from typing import Optional
from dotenv import load_dotenv
import base64
import io

# Import email modules using direct approach
import email
from email import encoders

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class EmailService:
    """Email service for sending notifications to pilgrims"""
    
    def __init__(self):
        # Gmail SMTP configuration
        self.smtp_server = "smtp.gmail.com"
        self.smtp_port = 587
        self.sender_email = os.getenv('SENDER_EMAIL', 'mandirsarthi@gmail.com')
        self.sender_password = os.getenv('SENDER_APP_PASSWORD')  # Gmail App Password
        self.sender_name = os.getenv('SENDER_NAME', 'MandirSarthi Team')
        
        # Demo mode flag
        demo_mode_env = os.getenv('EMAIL_DEMO_MODE', 'true').lower()
        self.demo_mode = demo_mode_env == 'true' or not self.sender_password
        
        if self.demo_mode:
            logger.info("📧 Email Service running in DEMO mode - emails will be logged only")
        else:
            logger.info("📧 Email Service running in LIVE mode - emails will be sent")
            # Test SMTP connection
            self._test_smtp_connection()
    
    def _test_smtp_connection(self) -> bool:
        """Test SMTP connection to ensure credentials are valid"""
        try:
            server = smtplib.SMTP(self.smtp_server, self.smtp_port)
            server.starttls()
            server.login(self.sender_email, self.sender_password)
            server.quit()
            logger.info("✅ SMTP connection test successful")
            return True
        except Exception as e:
            logger.error(f"❌ SMTP connection test failed: {e}")
            logger.warning("📧 Switching to DEMO mode due to SMTP failure")
            self.demo_mode = True
            return False
    
    def calculate_estimated_time(self, slot_time: str, current_queue_length: int = 0) -> str:
        """Calculate estimated darshan time based on queue"""
        try:
            slot_datetime = datetime.fromisoformat(slot_time.replace('Z', '+00:00'))
            
            # Add queue delay (assuming 2 minutes per person ahead)
            queue_delay = current_queue_length * 2
            estimated_time = slot_datetime + timedelta(minutes=queue_delay)
            
            # Format as 24-hour with AM/PM for clarity
            return estimated_time.strftime("%H:%M (%I:%M %p) on %B %d, %Y")
        except Exception as e:
            logger.error(f"Error calculating estimated time: {e}")
            return "your scheduled slot time"
    
    def send_booking_confirmation(self, email: str, name: str, token_number: str, 
                                slot_time: str, member_count: int = 1, qr_base64: str = None) -> bool:
        """Send booking confirmation email with QR code"""
        
        # Calculate estimated time
        estimated_time = self.calculate_estimated_time(slot_time)
        
        # Create HTML email content
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: linear-gradient(135deg, #ff9933, #138808); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }}
                .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                .token-details {{ background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ff9933; }}
                .qr-section {{ text-align: center; margin: 20px 0; }}
                .qr-code {{ max-width: 200px; height: auto; border: 2px solid #ddd; border-radius: 8px; }}
                .footer {{ text-align: center; margin-top: 20px; color: #666; font-size: 14px; }}
                .highlight {{ color: #ff9933; font-weight: bold; }}
                .blessing {{ color: #138808; font-style: italic; text-align: center; margin: 20px 0; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🕉️ MandirSarthi</h1>
                    <h2>Darshan Booking Confirmed!</h2>
                </div>
                <div class="content">
                    <p>Dear <strong>{name}</strong>,</p>
                    
                    <p>Your darshan token has been booked successfully. We are delighted to assist you in your spiritual journey.</p>
                    
                    <div class="token-details">
                        <h3>📋 Token Details:</h3>
                        <ul>
                            <li><strong>Token Number:</strong> <span class="highlight">{token_number}</span></li>
                            <li><strong>Number of Members:</strong> {member_count}</li>
                            <li><strong>Estimated Time:</strong> {estimated_time}</li>
                        </ul>
                    </div>
                    
                    {"<div class='qr-section'><h3>📱 Your QR Code:</h3><img src='cid:qr_code' class='qr-code' alt='QR Code'><p><em>Show this QR code at the temple for quick check-in</em></p></div>" if qr_base64 else ""}
                    
                    <div style="background: #e8f5e8; padding: 15px; border-radius: 8px; margin: 20px 0;">
                        <h3>📝 Important Instructions:</h3>
                        <ul>
                            <li>Please arrive <strong>15 minutes before</strong> your scheduled slot</li>
                            <li>Carry a valid photo ID for verification</li>
                            <li>Show this email or scan the QR code at the temple entrance</li>
                            <li>Follow temple dress code and guidelines</li>
                        </ul>
                    </div>
                    
                    <div class="blessing">
                        🙏 May your pilgrimage be blessed with divine grace!
                    </div>
                    
                    <p>If you have any questions or need assistance, please contact our support team.</p>
                    
                    <div class="footer">
                        <p>With warm regards,<br>
                        <strong>MandirSarthi Team</strong><br>
                        🌐 Smart Pilgrim Management System</p>
                    </div>
                </div>
            </div>
        </body>
        </html>
        """
        
        # Plain text version for email clients that don't support HTML
        text_content = f"""🕉️ MandirSarthi - Darshan Booking Confirmed!

Dear {name},

Your darshan token has been booked successfully.

📋 Token Details:
• Token Number: {token_number}
• Members: {member_count}
• Estimated Time: {estimated_time}

📝 Important Instructions:
• Please arrive 15 minutes before your scheduled slot
• Carry a valid photo ID for verification
• Show this email at the temple entrance
• Follow temple dress code and guidelines

🙏 May your pilgrimage be blessed with divine grace!

With warm regards,
MandirSarthi Team
🌐 Smart Pilgrim Management System
"""
        
        return self._send_email(
            to_email=email,
            subject=f"🕉️ Darshan Booking Confirmed - Token {token_number}",
            html_content=html_content,
            text_content=text_content,
            qr_base64=qr_base64,
            email_type="Booking Confirmation"
        )
    
    def send_checkin_notification(self, email: str, name: str, token_number: str) -> bool:
        """Send check-in confirmation email"""
        
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: linear-gradient(135deg, #138808, #ff9933); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }}
                .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                .status-box {{ background: #e8f5e8; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center; border: 2px solid #138808; }}
                .footer {{ text-align: center; margin-top: 20px; color: #666; font-size: 14px; }}
                .highlight {{ color: #138808; font-weight: bold; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🕉️ MandirSarthi</h1>
                    <h2>Check-in Successful!</h2>
                </div>
                <div class="content">
                    <p>Dear <strong>{name}</strong>,</p>
                    
                    <div class="status-box">
                        <h2>✅ You have successfully checked in!</h2>
                        <p><strong>Token:</strong> <span class="highlight">{token_number}</span></p>
                        <p><strong>Status:</strong> <span class="highlight">Ready for Darshan</span></p>
                    </div>
                    
                    <p>Please proceed to the designated queue area and wait for your turn.</p>
                    
                    <p style="text-align: center; color: #138808; font-style: italic; font-size: 18px;">
                        🙏 Have a blessed darshan!
                    </p>
                    
                    <div class="footer">
                        <p>With warm regards,<br>
                        <strong>MandirSarthi Team</strong></p>
                    </div>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_content = f"""🕉️ MandirSarthi - Check-in Successful!

Dear {name},

✅ You have successfully checked in!

Token: {token_number}
Status: Ready for Darshan

Please proceed to the designated queue area and wait for your turn.

🙏 Have a blessed darshan!

With warm regards,
MandirSarthi Team
"""
        
        return self._send_email(
            to_email=email,
            subject=f"✅ Check-in Successful - Token {token_number}",
            html_content=html_content,
            text_content=text_content,
            email_type="Check-in Confirmation"
        )
    
    def send_queue_update(self, email: str, name: str, estimated_wait: int, position: int = None) -> bool:
        """Send queue status update email"""
        
        position_text = f"You are currently #{position} in the queue." if position else ""
        
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: linear-gradient(135deg, #ff9933, #138808); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }}
                .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                .update-box {{ background: white; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center; border-left: 4px solid #ff9933; }}
                .footer {{ text-align: center; margin-top: 20px; color: #666; font-size: 14px; }}
                .highlight {{ color: #ff9933; font-weight: bold; font-size: 24px; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🕉️ MandirSarthi</h1>
                    <h2>Queue Update</h2>
                </div>
                <div class="content">
                    <p>Dear <strong>{name}</strong>,</p>
                    
                    <div class="update-box">
                        <h3>⏰ Current Wait Time</h3>
                        <p class="highlight">{estimated_wait} minutes</p>
                        {f"<p>{position_text}</p>" if position_text else ""}
                    </div>
                    
                    <p>We'll notify you when it's almost your turn for darshan.</p>
                    
                    <p style="text-align: center; color: #138808; font-style: italic;">
                        🙏 Thank you for your patience!
                    </p>
                    
                    <div class="footer">
                        <p>With warm regards,<br>
                        <strong>MandirSarthi Team</strong></p>
                    </div>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_content = f"""🕉️ MandirSarthi - Queue Update

Dear {name},

⏰ Current estimated wait time: {estimated_wait} minutes
{position_text}

We'll notify you when it's almost your turn for darshan.

🙏 Thank you for your patience!

With warm regards,
MandirSarthi Team
"""
        
        return self._send_email(
            to_email=email,
            subject="⏰ Queue Update - MandirSarthi",
            html_content=html_content,
            text_content=text_content,
            email_type="Queue Update"
        )
    
    def _send_email(self, to_email: str, subject: str, html_content: str, 
                   text_content: str, qr_base64: str = None, email_type: str = "Notification") -> bool:
        """Internal method to send email"""
        
        if self.demo_mode:
            return self._send_demo_email(to_email, subject, text_content, email_type)
        
        try:
            # Create message using email.message
            from email.message import EmailMessage
            msg = EmailMessage()
            msg['Subject'] = subject
            msg['From'] = f"{self.sender_name} <{self.sender_email}>"
            msg['To'] = to_email
            
            # Set the HTML content as the main body
            msg.set_content(text_content)
            msg.add_alternative(html_content, subtype='html')
            
            # Add QR code image if provided
            if qr_base64:
                try:
                    # Decode base64 image
                    image_data = base64.b64decode(qr_base64)
                    
                    # Add image as attachment
                    msg.add_attachment(image_data, maintype='image', subtype='png', 
                                     cid='qr_code', filename='qr_code.png')
                except Exception as e:
                    logger.warning(f"Failed to attach QR code: {e}")
            
            # Send email
            server = smtplib.SMTP(self.smtp_server, self.smtp_port)
            server.starttls()
            server.login(self.sender_email, self.sender_password)
            server.send_message(msg)
            server.quit()
            
            logger.info(f"✅ Email sent successfully to {to_email}")
            return True
            
        except Exception as e:
            logger.error(f"❌ Failed to send email to {to_email}: {e}")
            return False
    
    def _send_demo_email(self, to_email: str, subject: str, content: str, email_type: str) -> bool:
        """Demo mode - log email instead of sending"""
        
        logger.info(f"""
📧 DEMO EMAIL SENT
==================
To: {to_email}
Subject: {subject}
Type: {email_type}
Content:
{content}
==================
        """)
        
        # In demo mode, always return True
        return True

# Global email service instance
email_service = EmailService()

def send_booking_email(email: str, name: str, token_number: str, slot_time: str, 
                      member_count: int = 1, qr_base64: str = None) -> bool:
    """Convenience function to send booking confirmation email"""
    return email_service.send_booking_confirmation(email, name, token_number, slot_time, member_count, qr_base64)

def send_checkin_email(email: str, name: str, token_number: str) -> bool:
    """Convenience function to send check-in confirmation email"""
    return email_service.send_checkin_notification(email, name, token_number)

def send_queue_update_email(email: str, name: str, estimated_wait: int, position: int = None) -> bool:
    """Convenience function to send queue update email"""
    return email_service.send_queue_update(email, name, estimated_wait, position)

from flask import Blueprint, request, jsonify
from src.models.lead import Lead, db
import json
import smtplib
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from twilio.rest import Client
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

leads_bp = Blueprint('leads', __name__)

def send_admin_email(lead_data):
    """Send email notification to admin"""
    try:
        # Email configuration (using environment variables for security)
        smtp_server = "smtp.gmail.com"
        smtp_port = 587
        sender_email = os.getenv('SMTP_EMAIL', 'birdsoftware@gmail.com')
        sender_password = os.getenv('SMTP_PASSWORD', '')  # App password needed
        
        # Create message
        msg = MIMEMultipart()
        msg['From'] = sender_email
        msg['To'] = 'birdsoftware@gmail.com'
        msg['Subject'] = f"New Junk Removal Lead - {lead_data['full_name']}"
        
        # Email body
        body = f"""
New lead received for Bird's Swift Junk Removal:

Lead ID: {lead_data['id']}
Name: {lead_data['full_name']}
Email: {lead_data['email']}
Phone: {lead_data['phone']}
Service Address: {lead_data['service_address']}
Preferred Date: {lead_data.get('preferred_date', 'Not specified')}
Preferred Time: {lead_data.get('preferred_time', 'Any')}
Services Needed: {lead_data['job_types']}
Job Description: {lead_data.get('job_description', 'Not provided')}
How They Heard About Us: {lead_data.get('how_heard', 'Not specified')}

Submitted: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}

Please contact this customer as soon as possible!
        """
        
        msg.attach(MIMEText(body, 'plain'))
        
        # Send email (only if credentials are available)
        if sender_password:
            server = smtplib.SMTP(smtp_server, smtp_port)
            server.starttls()
            server.login(sender_email, sender_password)
            text = msg.as_string()
            server.sendmail(sender_email, 'birdsoftware@gmail.com', text)
            server.quit()
            return True
        else:
            print("Email credentials not configured - email not sent")
            return False
            
    except Exception as e:
        print(f"Error sending admin email: {str(e)}")
        return False

def send_customer_confirmation_email(lead_data):
    """Send confirmation email to customer"""
    try:
        smtp_server = "smtp.gmail.com"
        smtp_port = 587
        sender_email = os.getenv('SMTP_EMAIL', 'birdsoftware@gmail.com')
        sender_password = os.getenv('SMTP_PASSWORD', '')
        
        msg = MIMEMultipart()
        msg['From'] = sender_email
        msg['To'] = lead_data['email']
        msg['Subject'] = "Thank you for contacting Bird's Swift Junk Removal!"
        
        body = f"""
Hi {lead_data['full_name']},

Thank you for contacting Bird's Swift Junk Removal! We've received your request for junk removal services.

Your Request Details:
- Lead ID: {lead_data['id']}
- Services: {lead_data['job_types']}
- Service Address: {lead_data['service_address']}
- Preferred Date: {lead_data.get('preferred_date', 'Not specified')}

What happens next?
We'll contact you within 2-4 hours (during business hours) to discuss your needs and provide a free quote. 

For urgent requests, feel free to call us directly at (702) XXX-XXXX.

Best regards,
Brian "Bird" Bird
Bird's Swift Junk Removal
"Best prices, hard-working dad, will go the extra mile."
        """
        
        msg.attach(MIMEText(body, 'plain'))
        
        if sender_password:
            server = smtplib.SMTP(smtp_server, smtp_port)
            server.starttls()
            server.login(sender_email, sender_password)
            text = msg.as_string()
            server.sendmail(sender_email, lead_data['email'], text)
            server.quit()
            return True
        else:
            print("Email credentials not configured - customer email not sent")
            return False
            
    except Exception as e:
        print(f"Error sending customer email: {str(e)}")
        return False

def send_sms_notification(phone_number, message):
    """Send SMS notification using Twilio"""
    try:
        # Get Twilio credentials from environment variables
        account_sid = os.getenv('TWILIO_ACCOUNT_SID')
        auth_token = os.getenv('TWILIO_AUTH_TOKEN')
        twilio_phone = os.getenv('TWILIO_PHONE_NUMBER')
        
        if not all([account_sid, auth_token, twilio_phone]):
            print("Twilio credentials not configured - SMS not sent")
            print(f"SMS would be sent to {phone_number}: {message}")
            return False
        
        # Initialize Twilio client
        client = Client(account_sid, auth_token)
        
        # Send SMS
        message = client.messages.create(
            body=message,
            from_=twilio_phone,
            to=phone_number
        )
        
        print(f"SMS sent successfully. SID: {message.sid}")
        return True
        
    except Exception as e:
        print(f"Error sending SMS: {str(e)}")
        print(f"SMS would be sent to {phone_number}: {message}")
        return False

@leads_bp.route('/leads', methods=['POST'])
def create_lead():
    """Create a new lead from form submission"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['full_name', 'email', 'phone', 'service_address', 'job_types', 'consent_contact']
        for field in required_fields:
            if field not in data or not data[field]:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Convert job_types list to JSON string
        job_types_json = json.dumps(data['job_types']) if isinstance(data['job_types'], list) else data['job_types']
        
        # Create new lead
        lead = Lead(
            full_name=data['full_name'],
            email=data['email'],
            phone=data['phone'],
            service_address=data['service_address'],
            preferred_date=datetime.strptime(data['preferred_date'], '%Y-%m-%d').date() if data.get('preferred_date') else None,
            preferred_time=data.get('preferred_time'),
            job_types=job_types_json,
            job_description=data.get('job_description', ''),
            how_heard=data.get('how_heard', ''),
            consent_contact=data['consent_contact']
        )
        
        # Save to database
        db.session.add(lead)
        db.session.commit()
        
        # Send notifications
        lead_dict = lead.to_dict()
        
        # Send admin email
        send_admin_email(lead_dict)
        
        # Send customer confirmation email
        send_customer_confirmation_email(lead_dict)
        
        # Send customer SMS
        sms_message = f"Hi {data['full_name']}, thanks for contacting Bird's Swift Junk Removal! We'll contact you shortly. Lead ID: {lead.id}"
        send_sms_notification(data['phone'], sms_message)
        
        return jsonify({
            'success': True,
            'lead_id': lead.id,
            'message': 'Thank you! We\'ll contact you shortly.'
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Failed to create lead: {str(e)}'}), 500

@leads_bp.route('/leads', methods=['GET'])
def get_leads():
    """Get all leads (admin endpoint)"""
    try:
        leads = Lead.query.order_by(Lead.created_at.desc()).all()
        return jsonify([lead.to_dict() for lead in leads]), 200
    except Exception as e:
        return jsonify({'error': f'Failed to fetch leads: {str(e)}'}), 500

@leads_bp.route('/leads/<lead_id>', methods=['GET'])
def get_lead(lead_id):
    """Get specific lead by ID"""
    try:
        lead = Lead.query.get_or_404(lead_id)
        return jsonify(lead.to_dict()), 200
    except Exception as e:
        return jsonify({'error': f'Failed to fetch lead: {str(e)}'}), 500

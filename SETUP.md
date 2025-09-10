# Quick Setup Guide - Email & SMS Configuration

## 📧 Email Setup (Gmail)

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account settings
2. Navigate to "Security"
3. Enable "2-Step Verification"

### Step 2: Generate App Password
1. In Google Account Security settings
2. Click "App passwords"
3. Select "Mail" and "Other (custom name)"
4. Enter "Bird's Swift Junk Removal"
5. Copy the 16-character password

### Step 3: Configure Environment Variables
Create a `.env` file in your project root:
```bash
SMTP_EMAIL=birdsoftware@gmail.com
SMTP_PASSWORD=your_16_character_app_password_here
```

## 📱 SMS Setup (Twilio)

### Step 1: Create Twilio Account
1. Go to https://www.twilio.com/try-twilio
2. Sign up for a free account
3. Verify your phone number

### Step 2: Get Credentials
1. From Twilio Console Dashboard:
   - **Account SID** (starts with AC...)
   - **Auth Token** (click to reveal)
2. Get a phone number:
   - Go to "Phone Numbers" → "Manage" → "Buy a number"
   - Choose a Las Vegas area code (702) number

### Step 3: Add to Environment Variables
Add to your `.env` file:
```bash
TWILIO_ACCOUNT_SID=your_account_sid_here
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+17025551234
```

## 🚀 Testing

### Test Email
1. Submit a form on your website
2. Check the console logs for "Email sent successfully"
3. Check your inbox for the notification email

### Test SMS
1. Submit a form with your phone number
2. Check console logs for "SMS sent successfully"
3. You should receive an SMS confirmation

## 💰 Costs

### Gmail
- **Free** for basic usage (up to 100 emails/day)

### Twilio
- **Phone Number:** ~$1/month
- **SMS Messages:** ~$0.0075 per message
- **Free Trial:** $15 credit to start

## 🔧 Troubleshooting

### Email Issues
- Verify app password is correct (16 characters, no spaces)
- Check Gmail account has 2FA enabled
- Ensure SMTP_EMAIL matches the Gmail account

### SMS Issues
- Verify all Twilio credentials are correct
- Check phone number format (+1XXXXXXXXXX)
- Ensure Twilio account has sufficient balance

### Form Submission Issues
- Check browser console for JavaScript errors
- Verify backend is running and accessible
- Check network tab for API call responses

## 📞 Support

If you need help with setup:
1. Check the console logs for specific error messages
2. Verify all environment variables are set correctly
3. Test with a simple form submission first

Your website is ready to start capturing leads immediately!

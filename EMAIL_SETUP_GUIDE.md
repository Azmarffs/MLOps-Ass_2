# Email Setup Guide for Password Reset

## 🔧 **To Receive Real Password Reset Emails**

The password reset functionality is now configured to send real emails, but you need to set up Gmail App Password first.

### **Step 1: Enable 2-Factor Authentication on Gmail**

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Sign in with your Gmail account (`azmarkashif6077@gmail.com`)
3. Under "Signing in to Google", click **2-Step Verification**
4. Follow the steps to enable 2-factor authentication

### **Step 2: Generate App Password**

1. After enabling 2FA, go back to [Google Account Security](https://myaccount.google.com/security)
2. Under "Signing in to Google", click **App passwords**
3. Select **Mail** as the app
4. Select **Other (Custom name)** as the device
5. Enter "Microservices App" as the name
6. Click **Generate**
7. **Copy the 16-character password** (it will look like: `abcd efgh ijkl mnop`)

### **Step 3: Update Docker Compose Configuration**

Replace `your-app-password-here` in `docker-compose.yml` with your actual App Password:

```yaml
SMTP_PASS: your-actual-16-character-app-password
```

### **Step 4: Restart the Backend Service**

```bash
docker-compose up --build backend-service -d
```

### **Step 5: Test Password Reset**

1. Go to `http://localhost:3000/forgot-password`
2. Enter your email: `azmarkashif6077@gmail.com`
3. Click "Send Reset Link"
4. Check your Gmail inbox for the password reset email

## 📧 **Email Features**

- **Professional HTML email template**
- **Secure reset token** (expires in 1 hour)
- **Direct reset link** in the email
- **Fallback text link** if button doesn't work
- **Clear instructions** and security warnings

## 🔒 **Security Notes**

- App Passwords are safer than regular passwords
- The reset token expires after 1 hour
- Each token can only be used once
- Tokens are stored securely in the database

## 🚨 **Troubleshooting**

If emails still don't arrive:

1. **Check Spam folder** - Gmail might filter automated emails
2. **Verify App Password** - Make sure it's exactly 16 characters
3. **Check backend logs**: `docker-compose logs backend-service`
4. **Test with a different email** service if needed

## 📱 **Alternative: Use a Different Email Service**

If Gmail doesn't work, you can use other services:

### **Outlook/Hotmail**
```yaml
SMTP_HOST: smtp-mail.outlook.com
SMTP_PORT: 587
SMTP_USER: your-email@outlook.com
SMTP_PASS: your-password
```

### **Yahoo Mail**
```yaml
SMTP_HOST: smtp.mail.yahoo.com
SMTP_PORT: 587
SMTP_USER: your-email@yahoo.com
SMTP_PASS: your-app-password
```

---

**Once configured, you'll receive beautiful, professional password reset emails directly in your inbox!** 📬✨

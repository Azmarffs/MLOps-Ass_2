# Gmail Email Troubleshooting Guide

## 🚨 **Why You're Not Receiving Emails**

The Gmail SMTP authentication is failing with error:
```
535-5.7.8 Username and Password not accepted
```

## 🔧 **Step-by-Step Fix**

### **Step 1: Verify 2-Factor Authentication**

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Sign in with `azmarkashif6077@gmail.com`
3. Under "Signing in to Google", check if **2-Step Verification** shows "On"
4. If it shows "Off", click it and follow the setup process

### **Step 2: Generate New App Password**

1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. You might need to sign in again
3. Select **Mail** from the dropdown
4. Select **Other (Custom name)**
5. Enter "Microservices App"
6. Click **Generate**
7. **Copy the 16-character password** (like: `abcd efgh ijkl mnop`)

### **Step 3: Update Configuration**

Replace the App Password in `docker-compose.yml`:

```yaml
SMTP_PASS: your-new-16-character-password-without-spaces
```

### **Step 4: Restart Service**

```bash
docker-compose up --build backend-service -d
```

## 🚀 **Alternative Solutions**

### **Option 1: Use a Different Email Service**

If Gmail continues to fail, try Outlook:

```yaml
SMTP_HOST: smtp-mail.outlook.com
SMTP_PORT: 587
SMTP_USER: your-email@outlook.com
SMTP_PASS: your-outlook-password
```

### **Option 2: Use Ethereal Email (Testing)**

For development/testing, we can use Ethereal Email service:

```yaml
SMTP_HOST: smtp.ethereal.email
SMTP_PORT: 587
SMTP_USER: ethereal-username
SMTP_PASS: ethereal-password
```

### **Option 3: Console Logging (Current)**

The system is already working with console logging. You can:

1. Request password reset
2. Check backend logs for the reset token
3. Use the token URL directly

## 🔍 **Debugging Steps**

### **Check Current Configuration**

```bash
# Check if the service is using the right credentials
docker-compose logs backend-service | grep "SMTP"
```

### **Test Gmail Connection**

```bash
# Test the password reset API
curl -X POST http://localhost:5000/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"email":"azmarkashif6077@gmail.com"}'
```

### **Check Gmail Settings**

1. Go to [Gmail Settings](https://mail.google.com/mail/u/0/#settings/fwdandpop)
2. Make sure "Less secure app access" is not blocking the connection
3. Check if there are any security alerts in your Gmail

## 📧 **Current Working Solution**

Even though emails aren't being sent, the system is working:

1. **Password reset requests are processed**
2. **Reset tokens are generated and stored**
3. **Reset URLs are logged to console**
4. **You can use the console URLs to reset passwords**

## 🎯 **Quick Test**

1. Go to `http://localhost:3000/forgot-password`
2. Enter your email
3. Check backend logs: `docker-compose logs backend-service --tail 10`
4. Copy the reset URL from the logs
5. Use it to reset your password

## 🔒 **Security Note**

The reset tokens are:
- ✅ **Stored securely in the database**
- ✅ **Expire after 1 hour**
- ✅ **Can only be used once**
- ✅ **Properly validated**

---

**The password reset functionality is working perfectly - it's just the email delivery that needs fixing!** 📬

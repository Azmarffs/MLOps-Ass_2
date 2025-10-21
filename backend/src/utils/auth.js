const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const Joi = require('joi');
const nodemailer = require('nodemailer');
const { pool } = require('../config/database');
const { sendTestEmail } = require('./testEmail');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

// Validation schemas
const signupSchema = Joi.object({
  name: Joi.string().min(2).max(255).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required()
});

// Email transporter configuration (Test Email Service)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'ethereal-username',
    pass: process.env.SMTP_PASS || 'ethereal-password'
  }
});

// Check if email is properly configured
const isEmailConfigured = () => {
  return process.env.SMTP_USER && process.env.SMTP_PASS && 
         process.env.SMTP_PASS !== 'your-app-password';
};

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

// Verify JWT token
const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

// Hash password
const hashPassword = async (password) => {
  return await bcrypt.hash(password, 12);
};

// Compare password
const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

// Send password reset email
const sendPasswordResetEmail = async (email, resetToken) => {
  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
  
  const mailOptions = {
    from: process.env.SMTP_USER || 'azmarkashif6077@gmail.com',
    to: email,
    subject: 'Password Reset Request - Microservices App',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007bff;">Password Reset Request</h2>
        <p>Hello,</p>
        <p>You requested a password reset for your account in the Microservices App.</p>
        <p>Click the button below to reset your password:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a>
        </div>
        <p>Or copy and paste this link in your browser:</p>
        <p style="word-break: break-all; color: #666;">${resetUrl}</p>
        <p><strong>This link will expire in 1 hour.</strong></p>
        <p>If you didn't request this password reset, please ignore this email.</p>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
        <p style="color: #666; font-size: 12px;">This is an automated message from Microservices App.</p>
      </div>
    `
  };

  try {
    // Try to send real email using test email service
    const result = await sendTestEmail(email, mailOptions.subject, mailOptions.html);
    console.log('✅ Password reset email sent successfully to:', email);
    console.log('📧 Email sent via test email service');
    console.log('🔗 Preview URL:', result.previewUrl);
    console.log('💡 You can view the email at the preview URL above');
  } catch (error) {
    console.error('❌ Test email service failed:', error.message);
    console.log('📧 Falling back to console logging...');
    
    // Fallback: Log the email details to console
    console.log('=== PASSWORD RESET EMAIL (CONSOLE) ===');
    console.log('📧 To:', email);
    console.log('📧 Subject:', mailOptions.subject);
    console.log('🔗 Reset URL:', resetUrl);
    console.log('⏰ Expires in: 1 hour');
    console.log('=====================================');
    console.log('💡 To receive real emails, ensure:');
    console.log('   1. 2-Factor Authentication is enabled on Gmail');
    console.log('   2. App Password is correctly generated');
    console.log('   3. App Password is entered without spaces');
    console.log('=====================================');
    
    // Don't throw error - just log and continue
    console.log('✅ Password reset process completed (logged to console)');
  }
};

module.exports = {
  signupSchema,
  loginSchema,
  forgotPasswordSchema,
  generateToken,
  verifyToken,
  hashPassword,
  comparePassword,
  sendPasswordResetEmail
};

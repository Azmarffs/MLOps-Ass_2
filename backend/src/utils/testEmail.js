const nodemailer = require('nodemailer');

// Create a test email account for development
const createTestTransporter = async () => {
  try {
    // Create a test account using Ethereal Email service
    const testAccount = await nodemailer.createTestAccount();
    
    console.log('📧 Test email account created:');
    console.log('   Email:', testAccount.user);
    console.log('   Password:', testAccount.pass);
    
    const transporter = nodemailer.createTransporter({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
    
    return { transporter, testAccount };
  } catch (error) {
    console.error('❌ Failed to create test email account:', error);
    return null;
  }
};

// Send test email
const sendTestEmail = async (to, subject, html) => {
  const emailService = await createTestTransporter();
  
  if (!emailService) {
    throw new Error('Failed to create email service');
  }
  
  const { transporter, testAccount } = emailService;
  
  const mailOptions = {
    from: testAccount.user,
    to: to,
    subject: subject,
    html: html
  };
  
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Test email sent successfully!');
    console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info));
    console.log('🔗 You can view the email at:', nodemailer.getTestMessageUrl(info));
    
    return {
      success: true,
      previewUrl: nodemailer.getTestMessageUrl(info),
      messageId: info.messageId
    };
  } catch (error) {
    console.error('❌ Failed to send test email:', error);
    throw error;
  }
};

module.exports = {
  createTestTransporter,
  sendTestEmail
};

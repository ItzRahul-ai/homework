const nodemailer = require('nodemailer');

// HTML email template
const otpEmailTemplate = (otp) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Verify Your Account</title>
</head>
<body style="margin:0; padding:0; background-color:#f0f4f8; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0f4f8; padding: 40px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:16px; overflow:hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td align="center" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 40px 32px;">
              <div style="width:56px; height:56px; background:rgba(255,255,255,0.2); border-radius:50%; display:inline-block; line-height:56px; font-size:26px; margin-bottom:16px;">
                🔐
              </div>
              <h1 style="margin:0; color:#ffffff; font-size:26px; font-weight:700; letter-spacing:-0.5px;">
                Secure Dashboard
              </h1>
              <p style="margin:8px 0 0; color:rgba(255,255,255,0.85); font-size:14px;">
                Account Verification
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 40px 48px 32px;">
              <h2 style="margin:0 0 12px; color:#1a202c; font-size:22px; font-weight:700;">
                Verify Your Account
              </h2>
              <p style="margin:0 0 28px; color:#4a5568; font-size:15px; line-height:1.6;">
                Thanks for signing up! Use the OTP below to verify your email address and activate your account.
              </p>

              <!-- OTP Box -->
              <div style="background: linear-gradient(135deg, #f7f0ff 0%, #ede9fe 100%); border: 2px dashed #a78bfa; border-radius:12px; padding: 28px; text-align:center; margin-bottom:28px;">
                <p style="margin:0 0 8px; color:#6b7280; font-size:13px; font-weight:600; letter-spacing:1px; text-transform:uppercase;">
                  Your One-Time Password
                </p>
                <div style="font-size:48px; font-weight:800; letter-spacing:12px; color:#5b21b6; font-family:'Courier New', monospace; line-height:1.2;">
                  ${otp}
                </div>
              </div>

              <!-- Expiry Warning -->
              <div style="background:#fff7ed; border-left:4px solid #f97316; border-radius:0 8px 8px 0; padding:14px 18px; margin-bottom:28px;">
                <p style="margin:0; color:#9a3412; font-size:13px; line-height:1.5;">
                  ⏱️ <strong>This OTP expires in 5 minutes.</strong> Do not share it with anyone.
                </p>
              </div>

              <p style="margin:0; color:#4a5568; font-size:14px; line-height:1.6;">
                If you didn't create an account with <strong>Secure Dashboard</strong>, you can safely ignore this email.
              </p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding: 0 48px;">
              <hr style="border:none; border-top:1px solid #e2e8f0; margin:0;" />
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding: 24px 48px 36px;">
              <p style="margin:0; color:#a0aec0; font-size:12px; line-height:1.6;">
                © ${new Date().getFullYear()} Secure Dashboard. All rights reserved.<br/>
                This is an automated message — please do not reply.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
`;

// Send OTP email
const sendOtpEmail = async (email, otp) => {
  // Create transporter inside function to ensure env vars are loaded
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"Secure Dashboard" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: '🔐 Your OTP for Secure Dashboard',
    html: otpEmailTemplate(otp),
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ OTP email sent to ${email} — Message ID: ${info.messageId}`);
    return { success: true };
  } catch (error) {
    console.error(`❌ Failed to send OTP email to ${email}:`, error.message);
    return { success: false, error: error.message };
  }
};

module.exports = sendOtpEmail;

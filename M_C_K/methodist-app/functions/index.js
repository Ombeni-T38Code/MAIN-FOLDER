const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

const db = admin.firestore();

// Generate a 6-digit verification code
const generateVerificationCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Create email transporter using environment variables
const createTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
    tls: {
      rejectUnauthorized: true,
    },
  });
};

// Cloud Function to send verification code
exports.sendVerificationCode = functions.https.onCall(async (data, context) => {
  const { email, userId } = data;

  if (!email || !userId) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Email and userId are required"
    );
  }

  const verificationCode = generateVerificationCode();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

  // Store the verification code in Firestore
  await db.collection("verificationCodes").doc(email).set({
    code: verificationCode,
    userId: userId,
    email: email,
    expiresAt: expiresAt,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    used: false,
  });

  // Create email content with professional template
  const mailOptions = {
    from: `"Methodist App" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "🔐 Your Methodist App Verification Code",
    headers: {
      "X-Priority": "1",
      "X-MSMail-Priority": "High",
      "Importance": "High",
      "List-Unsubscribe": `<mailto:${process.env.EMAIL_USER}?subject=Unsubscribe>`,
      "Return-Path": process.env.EMAIL_USER,
    },
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Email Verification</title>
      </head>
      <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
        <div style="max-width: 480px; margin: 40px auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
            <div style="width: 60px; height: 60px; background-color: rgba(255, 255, 255, 0.2); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
              <span style="font-size: 28px;">📧</span>
            </div>
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;">Verify Your Email</h1>
            <p style="color: rgba(255, 255, 255, 0.9); margin: 10px 0 0 0; font-size: 14px;">Complete your account registration</p>
          </div>
          
          <!-- Content -->
          <div style="padding: 40px 30px;">
            <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
              Hello! Thank you for joining the Methodist community. Please use the verification code below to verify your email address:
            </p>
            
            <!-- Verification Code Box -->
            <div style="background: linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%); border: 2px solid #e0e7ff; border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 24px;">
              <p style="color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 12px 0;">Your Verification Code</p>
              <p style="font-size: 36px; font-weight: 700; color: #4f46e5; margin: 0; letter-spacing: 8px; font-family: 'Courier New', monospace;">${verificationCode}</p>
            </div>
            
            <!-- Instructions -->
            <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 0 8px 8px 0; padding: 16px; margin-bottom: 24px;">
              <p style="color: #92400e; margin: 0; font-size: 14px; line-height: 1.5;">
                <strong>⏱️ Important:</strong> This code will expire in <strong>10 minutes</strong> for your security.
              </p>
            </div>
            
            <!-- Steps -->
            <div style="margin-bottom: 24px;">
              <p style="color: #6b7280; font-size: 14px; margin: 0 0 12px 0; font-weight: 600;">How to verify:</p>
              <ol style="color: #4b5563; font-size: 14px; line-height: 1.8; margin: 0; padding-left: 20px;">
                <li>Return to the Methodist App</li>
                <li>Enter the verification code above</li>
                <li>Complete your account setup</li>
              </ol>
            </div>
            
            <!-- Security Notice -->
            <div style="background-color: #f3f4f6; border-radius: 8px; padding: 16px; margin-bottom: 24px;">
              <p style="color: #6b7280; font-size: 12px; margin: 0; line-height: 1.5;">
                <strong>🔒 Security Notice:</strong> If you didn't create an account with the Methodist App, please ignore this email. Someone may have entered your email by mistake.
              </p>
            </div>
          </div>
          
          <!-- Footer -->
          <div style="background-color: #f9fafb; padding: 24px 30px; text-align: center; border-top: 1px solid #e5e7eb;">
            <p style="color: #9ca3af; font-size: 12px; margin: 0;">
              Methodist App • Connecting our community
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Methodist App - Email Verification

Hello! Thank you for joining the Methodist community.

Your verification code is: ${verificationCode}

This code will expire in 10 minutes.

How to verify:
1. Return to the Methodist App
2. Enter the verification code above
3. Complete your account setup

If you didn't create an account with the Methodist App, please ignore this email.

---
Methodist App • Connecting our community
    `,
  };

  try {
    const transporter = createTransporter();
    await transporter.sendMail(mailOptions);
    return { success: true, message: "Verification code sent" };
  } catch (error) {
    console.error("Error sending email:", error);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to send verification code"
    );
  }
});

// Cloud Function to verify the code
exports.verifyCode = functions.https.onCall(async (data, context) => {
  const { email, code } = data;

  if (!email || !code) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Email and code are required"
    );
  }

  try {
    const doc = await db.collection("verificationCodes").doc(email).get();

    if (!doc.exists) {
      throw new functions.https.HttpsError(
        "not-found",
        "No verification code found for this email"
      );
    }

    const verificationData = doc.data();

    // Check if code is expired
    if (new Date() > verificationData.expiresAt.toDate()) {
      throw new functions.https.HttpsError(
        "deadline-exceeded",
        "Verification code has expired"
      );
    }

    // Check if code has been used
    if (verificationData.used) {
      throw new functions.https.HttpsError(
        "failed-precondition",
        "Verification code has already been used"
      );
    }

    // Check if code matches
    if (verificationData.code !== code) {
      throw new functions.https.HttpsError(
        "invalid-argument",
        "Invalid verification code"
      );
    }

    // Mark code as used
    await db.collection("verificationCodes").doc(email).update({
      used: true,
      usedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // Verify the user email in Firebase Auth (requires Admin SDK privileges)
    try {
      await admin.auth().updateUser(verificationData.userId, {
        emailVerified: true,
      });
    } catch (authError) {
      console.log("Could not verify email in Auth:", authError.message);
    }

    return { success: true, message: "Email verified successfully" };
  } catch (error) {
    if (error instanceof functions.https.HttpsError) {
      throw error;
    }
    console.error("Error verifying code:", error);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to verify code"
    );
  }
});

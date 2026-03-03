const nodemailer = require('nodemailer');
const crypto = require('crypto');
const NewEnquiries = require('../../models/newenquiries');

// Configure Nodemailer
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // Use STARTTLS
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  logger: true, // Enable logging
  debug: true   // Show debug output
});

// Controller to request OTP for password reset
exports.requestOtpToReset = async (req, res) => {
  const { email } = req.body;

  try {
    // Check if email exists in newenquiries collection
    const userRecord = await NewEnquiries.findOne({ email });

    if (!userRecord) {
      return res.status(404).json({ message: 'Email not registered' });
    }

    const otp = crypto.randomInt(100000, 999999); // Generate a 6-digit OTP

    // Update OTP and expiration time in the matched record
    userRecord.otp = otp;
    userRecord.otpExpires = Date.now() + 10 * 60 * 1000; // OTP expires in 10 minutes
    await userRecord.save();

    // Send OTP email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP code is ${otp}`,
    });

    res.json({ message: 'OTP sent successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to process request' });
  }
};

// Controller to verify OTP for password reset
exports.verifyOtpToReset = async (req, res) => {
  const { email, otp } = req.body;

  try {
    // Check if email exists in newenquiries collection
    const userRecord = await NewEnquiries.findOne({ email });

    if (!userRecord || userRecord.otp !== otp || userRecord.otpExpires < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Clear OTP after successful verification
    userRecord.otp = null;
    userRecord.otpExpires = null;
    await userRecord.save();

    res.json({ success: true, message: 'OTP verified successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to process request' });
  }
};

// Controller to update password
exports.updatePassword = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Step 1: Find the user in the newenquiries collection
    const userRecord = await NewEnquiries.findOne({ email });

    if (!userRecord) {
      return res.status(404).json({ message: 'Email not registered' });
    }

    // Step 2: Update the password in newenquiries collection
    userRecord.password = password; // Assuming you have a password field in the schema
    await userRecord.save();

    res.json({ success: true, message: 'Password updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to process request' });
  }
};

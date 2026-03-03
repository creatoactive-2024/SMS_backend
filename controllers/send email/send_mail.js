// const nodemailer = require('nodemailer');

// // Configure Nodemailer
// const transporter = nodemailer.createTransport({
//   host: 'smtp.gmail.com',
//   port: 587,
//   secure: false, // Use STARTTLS
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
//   logger: true, // Enable logging
//   debug: true   // Show debug output
// });

// // Controller to send email
// exports.sendEmail = async (req, res) => {
//   const { to, subject, body } = req.body;  // Extract to, subject, and body from request

//   try {
//     // Send email
//     const mailResponse = await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to,           // Email address to send to
//       subject,      // Email subject
//       text: body,   // Email body
//     });

//     if (mailResponse.accepted.length > 0) {
//       // Email sent successfully
//       res.json({ success: true, message: 'Email sent successfully' });
//     } else {
//       // Email not sent
//       res.json({ success: false, message: 'Failed to send email' });
//     }
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: 'Error occurred while sending email' });
//   }
// };






const nodemailer = require('nodemailer');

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

// Controller to send email
exports.sendEmail = async (req, res) => {
  const { to, subject, body } = req.body;  // Extract to, subject, and body from request

  try {
    // Send email
    const mailResponse = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,           // Email address to send to
      subject,      // Email subject
      html: body,   // Email body as HTML
    });

    if (mailResponse.accepted.length > 0) {
      // Email sent successfully
      res.json({ success: true, message: 'Email sent successfully' });
    } else {
      // Email not sent
      res.json({ success: false, message: 'Failed to send email' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Error occurred while sending email' });
  }
};


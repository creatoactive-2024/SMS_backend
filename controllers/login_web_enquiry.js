// const mongoose = require('mongoose');
// const Enquiry = require('../models/newenquiries'); // Adjust the path to your model file

// const loginUser = async (req, res) => {
//   const { email, password } = req.body;

//   // Check if email and password are provided
//   if (!email || !password) {
//     return res.status(400).json({
//       success: false,
//       message: 'Email and password are required',
//     });
//   }

//   try {
//     // Get the dynamic model from mongoose based on collection name
//     const Model = mongoose.model('newenquiries');

//     // Find the record by email
//     const user = await Model.findOne({ email });

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: 'No user found with the provided email',
//       });
//     }

//     // Check if the password matches (assuming passwords are stored as plain text, otherwise you should use bcrypt for hashing)
//     if (user.password === password) {
//       return res.status(200).json({
//         success: true,
//         message: 'Successfully logged in',
//       });
//     } else {
//       return res.status(401).json({
//         success: false,
//         message: 'Incorrect password',
//       });
//     }
//   } catch (error) {
//     console.error('Error in loginUser:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'An error occurred while processing the request',
//     });
//   }
// };

// module.exports = { loginUser };



const mongoose = require('mongoose');
const Enquiry = require('../models/newenquiries'); // Adjust the path to your model file

const loginUser = async (req, res) => {
  const { email } = req.body; // Only retrieve email from request

  // Check if email is provided
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email is required',
    });
  }

  try {
    // Get the dynamic model from mongoose based on collection name
    const Model = mongoose.model('newenquiries');

    // Find the record by email
    const user = await Model.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No user found with the provided email',
      });
    }

    // Since password check is not required, return success if user is found
    return res.status(200).json({
      success: true,
      message: 'Successfully logged in',
    });

  } catch (error) {
    console.error('Error in loginUser:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing the request',
    });
  }
};

module.exports = { loginUser };

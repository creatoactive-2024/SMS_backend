// const mongoose = require('mongoose');
// const Enquiry = require('../models/newenquiries'); // Adjust the path to your model file

// const newEnquiryForm = async (req, res) => {
//   const { collectionName, id, email, ...updateFields } = req.body;

//   // Check if collectionName and email are provided
//   if (!collectionName || !email) {
//     return res.status(400).json({
//       success: false,
//       message: 'Collection name and email are required',
//     });
//   }

//   try {
//     // Get the dynamic model from mongoose based on collection name
//     const Model = mongoose.model(collectionName);

//     let record;

//     // If ID is provided, update the existing record by ID
//     if (id) {
//       record = await Model.findById(id);
//       if (!record) {
//         return res.status(404).json({
//           success: false,
//           message: 'Record not found for the provided ID',
//         });
//       }

//       // Update the record
//       const updatedRecord = await Model.findByIdAndUpdate(id, { ...updateFields, modified_date: Date.now() }, { new: true });

//       return res.status(200).json({
//         success: true,
//         message: 'Data updated successfully',
//         data: updatedRecord,
//       });
//     } else {
//       // Check if email already exists in the collection
//       record = await Model.findOne({ email });

//       if (record) {
//         // Update the existing record with new fields
//         const updatedRecord = await Model.findByIdAndUpdate(record._id, { ...updateFields, modified_date: Date.now() }, { new: true });

//         return res.status(200).json({
//           success: true,
//           message: 'Data updated successfully',
//           data: updatedRecord,
//         });
//       } else {
//         // Insert a new record
//         const newRecord = new Model({ email, ...updateFields, created_date: Date.now() });
//         const savedRecord = await newRecord.save();

//         return res.status(201).json({
//           success: true,
//           message: 'New data inserted successfully',
//           data: savedRecord,
//         });
//       }
//     }
//   } catch (error) {
//     console.error('Error in newEnquiryForm:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'An error occurred while processing the request',
//     });
//   }
// };

// module.exports = { newEnquiryForm };



const mongoose = require('mongoose');
const crypto = require('crypto'); // Import the crypto module for password generation
const Enquiry = require('../models/newenquiries'); // Adjust the path to your model file

const newEnquiryForm = async (req, res) => {
  const { collectionName, id, email, ...updateFields } = req.body;

  // Check if collectionName and email are provided
  if (!collectionName || !email) {
    return res.status(400).json({
      success: false,
      message: 'Collection name and email are required',
    });
  }

  try {
    // Get the dynamic model from mongoose based on collection name
    const Model = mongoose.model(collectionName);

    let record;

    // If ID is provided, update the existing record by ID
    if (id) {
      record = await Model.findById(id);
      if (!record) {
        return res.status(404).json({
          success: false,
          message: 'Record not found for the provided ID',
        });
      }

      // Update the record
      const updatedRecord = await Model.findByIdAndUpdate(id, { ...updateFields, modified_date: Date.now() }, { new: true });

      return res.status(200).json({
        success: true,
        message: 'Data updated successfully',
        data: updatedRecord,
      });
    } else {
      // Check if email already exists in the collection
      record = await Model.findOne({ email });

      if (record) {
        // Update the existing record with new fields
        const updatedRecord = await Model.findByIdAndUpdate(record._id, { ...updateFields, modified_date: Date.now() }, { new: true });

        return res.status(200).json({
          success: true,
          message: 'Data updated successfully',
          data: updatedRecord,
        });
      } else {
        // Generate a random password for the new record
        const randomPassword = crypto.randomBytes(3).toString('hex'); // Generates a 16-character random password

        // Insert a new record with the generated password
        const newRecord = new Model({
          email,
          password: randomPassword, // Add the random password to the new record
          ...updateFields,
          created_date: Date.now(),
        });

        const savedRecord = await newRecord.save();

        return res.status(201).json({
          success: true,
          message: 'New data inserted successfully',
          data: savedRecord,
        });
      }
    }
  } catch (error) {
    console.error('Error in newEnquiryForm:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing the request',
    });
  }
};

module.exports = { newEnquiryForm };

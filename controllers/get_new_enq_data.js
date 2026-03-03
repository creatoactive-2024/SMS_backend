const mongoose = require('mongoose');

const getUserData = async (req, res) => {
  const { collectionName, email } = req.body;

  // Check if collection name and email are provided
  if (!collectionName || !email) {
    return res.status(400).json({
      success: false,
      message: 'Collection name and email are required',
    });
  }

  try {
    // Get the dynamic model from mongoose based on collection name
    const Model = mongoose.model(collectionName);

    // Search for a record with the matching email
    const record = await Model.findOne({ email });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Record not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Record found',
      data: record,
    });
  } catch (error) {
    console.error('Error fetching user data:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching user data',
    });
  }
};

module.exports = { getUserData };

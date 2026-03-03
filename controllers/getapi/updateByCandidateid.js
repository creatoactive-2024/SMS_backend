// controllers/candidateController.js




// const mongoose = require('mongoose');

// const updateDocument = async (req, res) => {
//     try {
//       const { collectionName, candidate_id, updatedData } = req.body;
  
//       if (!collectionName || !candidate_id || !updatedData) {
//         return res.status(400).json({ error: 'Missing required fields in the request body' });
//       }
  
//       // Validate if the collectionName is a valid Mongoose model
//       if (!mongoose.connection.models[collectionName]) {
//         return res.status(400).json({ error: 'Invalid collectionName' });
//       }
  
//       // Update the document based on collection name and candidate ID
//       const updatedDocument = await mongoose.connection.models[collectionName].findOneAndUpdate(
//         { candidate_id }, // Assuming candidate_id is the field name in the database
//         updatedData,
//         { new: true }
//       );
  
//       if (!updatedDocument) {
//         return res.status(404).json({ error: 'Document not found' });
//       }
  
//       res.json(updatedDocument);
//     } catch (error) {
//       console.error('Error updating document:', error);
//       res.status(500).json({ error: 'Internal Server Error' });
//     }
//   };
  
  
// module.exports = {
//   updateDocument,
// };



const mongoose = require('mongoose');

const updateDocument = async (req, res) => {
  try {
    const { collectionName, candidate_id, updatedData } = req.body;

    if (!collectionName || !candidate_id || !updatedData) {
      return res.status(400).json({ error: 'Missing required fields in the request body' });
    }

    // Validate if the collectionName is a valid Mongoose model
    if (!mongoose.connection.models[collectionName]) {
      return res.status(400).json({ error: 'Invalid collectionName' });
    }

    // Update the document based on collection name and candidate ID
    const updateResult = await mongoose.connection.models[collectionName].updateMany(
      { candidate_id }, // Assuming candidate_id is the field name in the database
      { $set: updatedData },
      { new: true }
    );

    if (updateResult.nModified === 0) {
      return res.status(404).json({ error: 'Document not found' });
    }

    const updatedDocuments = await mongoose.connection.models[collectionName].find({ candidate_id });
    res.json(updatedDocuments);
  } catch (error) {
    console.error('Error updating document:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = {
  updateDocument,
};

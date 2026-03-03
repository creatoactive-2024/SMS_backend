// const express = require('express');
// const router = express.Router();
// const mongoose = require('mongoose');

// // Route to retrieve a list of values from a specified field in a collection
// exports.getList = async (req, res) => {
//   try {
//     // Add the logging statement here to check available models
//     console.log('Available Models:', Object.keys(mongoose.models));

//     // Extract collection name and field name from the request body
//     const { collectionName, fieldName } = req.body;

//     if (!collectionName || !fieldName) {
//       return res.status(400).json({ error: 'Collection name and field name are required.' });
//     }

//     // Ensure the first letter of the provided collection name is capitalized
//     const modelName = collectionName.charAt(0).toUpperCase() + collectionName.slice(1);

//     // Check if the provided collection name corresponds to an existing model
//     const existingModel = mongoose.models[modelName];

//     if (!existingModel) {
//       return res.status(400).json({ error: `Model not found for collection: ${collectionName}.` });
//     }

//     // Find all documents in the specified collection
//     const documents = await existingModel.find({});

//     // Extract the values of the specified field from all documents
//     const fieldValues = documents.map(doc => doc[fieldName]);

//     // Return the list of field values
//     res.status(200).json({ fieldValues });
//   } catch (error) {
//     console.error('Error:', error);
//     res.status(500).json({ error: 'Internal server error.' });
//   }
// };




// Import required modules
const mongoose = require('mongoose');

// Route to retrieve a list of values from a specified field in a collection
// exports.getList = async (req, res) => {
//   try {
//     // Extract parameters from the request body
//     const { collectionName, fieldName } = req.body;

//     // Check if collectionName and fieldName are provided
//     if (!collectionName || !fieldName) {
//       return res.status(400).json({ error: 'Collection name and field name are required in the request body' });
//     }

//     // Log the requested collection
//     console.log('Requested Collection:', collectionName);

//     // Check if the requested collection exists
//     const collectionExists = await mongoose.connection.db.collection(collectionName).estimatedDocumentCount();

//     if (collectionExists > 0) {
//       console.log(`Collection '${collectionName}' found.`);

//       // Check if the model for the collection already exists
//       const existingModels = mongoose.modelNames();
//       let Model;

//       // If model exists, use it; otherwise, create a new one
//       if (existingModels.includes(collectionName)) {
//         Model = mongoose.model(collectionName);
//       } else {
//         // Create a schema with the specified field
//         const collectionSchema = new mongoose.Schema({
//           [fieldName]: String // Adjust the type based on your field type
//         });

//         // Create the model
//         Model = mongoose.model(collectionName, collectionSchema);
//       }

//       // Fetch all data from the Mongoose Model with the selected field
//       const collectionData = await Model.find().select(fieldName);

//       if (collectionData.length > 0) {
//         res.status(200).json(collectionData);
//       } else {
//         res.status(404).json({ error: 'Collection is empty' });
//       }
//     } else {
//       console.log(`Collection '${collectionName}' not found.`);
//       res.status(404).json({ error: 'Collection not found' });
//     }
//   } catch (error) {
//     console.error('Error:', error);
//     res.status(500).json({ error: error.message });
//   }
// };


exports.getList = async (req, res) => {
  try {
    const { collectionName, fieldName } = req.body;

    if (!collectionName || !fieldName) {
      return res.status(400).json({
        error: "collectionName and fieldName are required",
      });
    }

    // Check collection existence
    const collection = mongoose.connection.db.collection(collectionName);
    const count = await collection.estimatedDocumentCount();

    if (!count) {
      return res.status(404).json({ error: "Collection not found or empty" });
    }

    /**
     * IMPORTANT FIX:
     * Delete cached model if it exists
     */
    if (mongoose.models[collectionName]) {
      delete mongoose.models[collectionName];
    }

    /**
     * Create fully flexible schema
     */
    const DynamicModel = mongoose.model(
      collectionName,
      new mongoose.Schema({}, { strict: false }),
      collectionName
    );

    /**
     * SELECT REAL FIELD NAMES FROM DB
     */
    const data = await DynamicModel.find({})
      .select({
        [fieldName]: 1,
        class_max_students: 1,
        building_name: 1,
        floor_name: 1,
        class_online: 1,
        characteristics_tag: 1,
        class_note: 1,
      })
      .lean();

    res.status(200).json(data);
  } catch (error) {
    console.error("Error in getListWithDetails:", error);
    res.status(500).json({ error: error.message });
  }
};

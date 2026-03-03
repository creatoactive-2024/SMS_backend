
const mongoose = require('mongoose');

// Function to get or create a Mongoose model based on a schema and collection name
const getModel = (modelName, schema) => {
  return mongoose.models[modelName] || mongoose.model(modelName, schema);
};

const createDocument1 = async (req, res) => {
  try {
    const { collectionName, data } = req.body;

    if (!collectionName || !data) {
      return res.status(400).json({ error: 'Collection name and data are required.' });
    }

    // Ensure the first letter of the provided collection name is capitalized
    const modelName = collectionName.charAt(0).toUpperCase() + collectionName.slice(1);
    console.log("existingModel at 1", modelName);


    // Check if the provided collection name corresponds to an existing model
    const existingModel = mongoose.models[modelName];
    let Model;
    console.log("existingModel at 1", existingModel);

    if (!existingModel) {
      // Construct the schema definition based on the provided data
      const schemaDefinition = {};
      Object.keys(data).forEach((key) => {
        schemaDefinition[key] = { type: typeof data[key] };
    });

      // Create the schema using the constructed definition
      const schema = new mongoose.Schema(schemaDefinition);
      Model = getModel(modelName, schema);
    } else {
      // If the model already exists, use it
      Model = existingModel;
    }

    // Check if document ID is present in the request body
    if (data._id) {
      // If ID is present, try to find and update the document
      const existingDocument = await Model.findByIdAndUpdate(data._id, data, { new: true });
      if (!existingDocument) {
        return res.status(404).json({ error: 'Document not found.' });
      }

      return res.status(200).json({ message: 'Document updated successfully.' });
    } else {
      // If ID is not present, create a new document using the provided data
      const newDocument = new Model(data);
      await newDocument.save();

      return res.status(201).json({ message: 'Document created successfully.' });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};

module.exports = { createDocument1 };


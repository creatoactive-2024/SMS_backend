










const mongoose = require('mongoose');

// Function to get or create a Mongoose model based on a schema and collection name
const getModel = (collectionName, schema) => {
  return mongoose.models[collectionName] || mongoose.model(collectionName, schema);
};

// DELETE API endpoint
exports.deleteData = async (req, res) => {
  try {
    const requestData = req.body;

    if (!Array.isArray(requestData)) {
      return res.status(400).json({ error: 'Invalid request data. Expecting an array.' });
    }

    const responses = [];

    for (const { collectionName, ids } of requestData) {
      if (!collectionName || !ids || !Array.isArray(ids)) {
        responses.push({ error: 'Collection name and array of IDs are required.' });
        continue;
      }

      // Define a basic schema for your models
      const basicSchema = new mongoose.Schema({});

      // Use getModel with the corrected title case model name and the basic schema
      const existingModel = getModel(collectionName, basicSchema);

      if (!existingModel) {
        responses.push({ error: `Model not found for collection: ${collectionName}.` });
        continue;
      }

      // Check if all IDs in the array are valid ObjectId instances
      const areAllValidObjectIds = ids.every(id => mongoose.Types.ObjectId.isValid(id));

      // Delete documents based on the type of ID
      let deleteResult;
      if (areAllValidObjectIds) {
        // If all IDs are valid ObjectId instances, assume they are document IDs
        deleteResult = await existingModel.deleteMany({ _id: { $in: ids } });
      } else {
        // Otherwise, assume they are candidate IDs and delete accordingly
        deleteResult = await existingModel.deleteMany({ candidateId: { $in: ids } });
      }

      if (deleteResult.deletedCount > 0) {
        responses.push({ message: `Deleted ${deleteResult.deletedCount} documents for collection: ${collectionName}.` });
      } else {
        responses.push({ message: `No documents found for deletion in collection: ${collectionName}.` });
      }
    }

    return res.status(200).json(responses);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};

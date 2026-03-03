// routes/deleteMultipleRecords.js

const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Function to get or create a Mongoose model based on a schema and collection name
const getModel = (collectionName, schema) => {
  return mongoose.models[collectionName] || mongoose.model(collectionName, schema);
};

// DELETE Multiple Records API endpoint
exports.deleteDataByCandidateId = async (req, res) => {
  try {
    const requestData = req.body;

    if (!Array.isArray(requestData)) {
      return res.status(400).json({ error: 'Invalid request data. Expecting an array.' });
    }

    const responses = [];

    for (const { collectionName, candidateIds } of requestData) {
      if (!collectionName || !candidateIds || !Array.isArray(candidateIds)) {
        responses.push({ error: 'Collection name and array of candidate IDs are required.' });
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

      // Delete documents based on the candidate_id field
      const deleteResult = await existingModel.deleteMany({ candidate_id: { $in: candidateIds } });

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


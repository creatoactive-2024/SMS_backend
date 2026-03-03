// const mongoose = require('mongoose');


// exports.UpdateRecord = async (req, res) => {
//     try {
//         const { collectionName, _id, data } = req.body;
    
//         if (!collectionName || !_id || !data) {
//           return res.status(400).json({ error: 'Collection name, _id, and data are required.' });
//         }
    
//         // Capitalize the collection name to match the model name convention
//         const modelName = collectionName.charAt(0).toUpperCase() + collectionName.slice(1);
//     console.log("modelName", modelName);

//         // Check if the model exists
//         const Model = mongoose.models[modelName];
//         if (!Model) {
//           return res.status(404).json({ error: `Model not found for collection: ${collectionName}.` });
//         }
    
//         // Update the document
//         const updatedDocument = await Model.findByIdAndUpdate(_id, data, { new: true });
    
//         if (!updatedDocument) {
//           return res.status(404).json({ error: `Document not found for collection: ${collectionName}.` });
//         }
    
//         return res.status(200).json({ message: `Document updated successfully for collection: ${collectionName}.`, updatedDocument });
//       } catch (error) {
//         console.error('Error updating record:', error);
//         return res.status(500).json({ error: 'Internal server error.' });
//       }
//     };
    



const mongoose = require('mongoose');

// Function to get or create a Mongoose model based on a schema and collection name
const getModel = (collectionName, schema) => {
    // Try to find the model by both uppercase and lowercase versions of the collection name
    let modelName = collectionName.charAt(0).toUpperCase() + collectionName.slice(1);
    let Model = mongoose.models[modelName];

    if (!Model) {
        modelName = collectionName.charAt(0).toLowerCase() + collectionName.slice(1);
        Model = mongoose.models[modelName];
    }

    if (!Model) {
        // If the model doesn't exist, create a new one
        Model = mongoose.model(modelName, schema);
    }

    return Model;
};

const UpdateRecord = async (req, res) => {
    try {
        const { collectionName, data, _id } = req.body;

        if (!collectionName || !data || !_id) {
            return res.status(400).json({ error: 'Collection name, data, and ID are required.' });
        }

        // Construct the schema definition based on the provided data
        const schemaDefinition = {};
        Object.keys(data).forEach((key) => {
            schemaDefinition[key] = { type: typeof data[key] };
        });

        // Create the schema using the constructed definition
        const schema = new mongoose.Schema(schemaDefinition);

        // Get or create the Mongoose model based on the collection name and schema
        const Model = getModel(collectionName, schema);

        // Try to find and update the document
        const existingDocument = await Model.findByIdAndUpdate(_id, data, { new: true });

        if (!existingDocument) {
            return res.status(404).json({ error: `Document not found for collection: ${collectionName}.` });
        }

        return res.status(200).json({ message: `Document updated successfully for collection: ${collectionName}.` });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal server error.' });
    }
};

module.exports = { UpdateRecord };

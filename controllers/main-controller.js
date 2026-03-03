


//this code used to get data using collection name and id only
// const mongoose = require('mongoose');

// exports.getCollectionData = async (req, res) => {
//   try {
//     const { collectionName, id } = req.body;

//     if (!collectionName) {
//       return res.status(400).json({ error: 'Collection name is required in the request body' });
//     }

//     console.log('Requested Collection:', collectionName);

//     // List all collections in the current database
//     const collections = await mongoose.connection.db.listCollections().toArray();
//     const collectionExists = collections.some((col) => col.name === collectionName);

//     if (collectionExists) {
//       console.log(`Collection '${collectionName}' found.`);

//       // Check if the model for the collection already exists
//       const existingModels = mongoose.modelNames();
//       let Model;

//       if (existingModels.includes(collectionName)) {
//         Model = mongoose.model(collectionName);
//       } else {
//         // Adjust the schema based on your actual data structure
//         const collectionSchema = new mongoose.Schema({});
//         Model = mongoose.model(collectionName, collectionSchema);
//       }

//       if (id) {
//         // Fetch data by ID if provided
//         const document = await Model.findById(id);
//         if (document) {
//           res.status(200).json(document);
//         } else {
//           res.status(404).json({ error: 'Document not found' });
//         }
//       } else {
//         // Fetch all data from the Mongoose Model
//         const collectionData = await Model.find();

//         if (collectionData.length > 0) {
//           res.status(200).json(collectionData);
//         } else {
//           res.status(404).json({ error: 'Collection is empty' });
//         }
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




// //this is used to get data using collection name and id or candidate id
// const mongoose = require('mongoose');

// exports.getCollectionData = async (req, res) => {
//   try {
//     const { collectionName, id, candidate_id } = req.body;

//     if (!collectionName) {
//       return res.status(400).json({ error: 'Collection name is required in the request body' });
//     }

//     console.log('Requested Collection:', collectionName);

//     // List all collections in the current database
//     const collections = await mongoose.connection.db.listCollections().toArray();
//     const collectionExists = collections.some((col) => col.name === collectionName);

//     if (collectionExists) {
//       console.log(`Collection '${collectionName}' found.`);

//       // Check if the model for the collection already exists
//       const existingModels = mongoose.modelNames();
//       let Model;

//       if (existingModels.includes(collectionName)) {
//         Model = mongoose.model(collectionName);
//       } else {
//         // Adjust the schema based on your actual data structure
//         const collectionSchema = new mongoose.Schema({});
//         Model = mongoose.model(collectionName, collectionSchema);
//       }

//       let query = {};

//       if (id) {
//         query._id = id;
//       } else if (candidate_id) {
//         query.candidate_id = candidate_id;
//       }

//       if (Object.keys(query).length > 0) {
//         // Fetch data by ID or candidate_id if provided
//         const document = await Model.findOne(query);

//         if (document) {
//           res.status(200).json(document);
//         } else {
//           res.status(404).json({ error: 'Document not found' });
//         }
//       } else {
//         // Fetch all data from the Mongoose Model
//         const collectionData = await Model.find();

//         if (collectionData.length > 0) {
//           res.status(200).json(collectionData);
//         } else {
//           res.status(404).json({ error: 'Collection is empty' });
//         }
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



const mongoose = require('mongoose');

exports.getCollectionData = async (req, res) => {
  try {
    const { collectionName, id, candidate_id } = req.body;

    if (!collectionName) {
      return res.status(400).json({ error: 'Collection name is required in the request body' });
    }

    console.log('Requested Collection:', collectionName);

    // List all collections in the current database
    const collections = await mongoose.connection.db.listCollections().toArray();
    const collectionExists = collections.some((col) => col.name === collectionName);

    if (collectionExists) {
      console.log(`Collection '${collectionName}' found.`);

      // Check if the model for the collection already exists
      const existingModels = mongoose.modelNames();
      let Model;

      if (existingModels.includes(collectionName)) {
        Model = mongoose.model(collectionName);
      } else {
        // Adjust the schema based on your actual data structure
        const collectionSchema = new mongoose.Schema({});
        Model = mongoose.model(collectionName, collectionSchema);
      }

      let query = {};

      if (id) {
        query._id = id;
      } else if (candidate_id) {
        query.candidate_id = candidate_id;
      }

      if (Object.keys(query).length > 0) {
        // Fetch data by ID or candidate_id if provided
        const document = await Model.findOne(query);

        if (document) {
          res.status(200).json(document);
        } else {
          res.status(404).json({ error: 'Document not found' });
        }
      } else {
        // Fetch all data from the Mongoose Model
        const collectionData = await Model.find();

        if (collectionData.length > 0) {
          res.status(200).json(collectionData);
        } else {
          // Instead of sending an error response, send an empty array or object
          res.status(200).json([]); // Or use res.status(200).json({}) if you prefer an empty object
        }
      }
    } else {
      console.log(`Collection '${collectionName}' not found.`);
      res.status(404).json({ error: 'Collection not found' });
    }
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
};

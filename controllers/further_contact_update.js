



// const mongoose = require('mongoose');
// const FurtherContact = require('../models/furthercontacts'); // Adjust path as needed

// const FurtherContactUpdate = async (req, res) => {
//     const { collectionName, candidateId, updatedContacts } = req.body;

//     try {
//         let Model;
//         switch (collectionName) {
//             case 'furtherContacts':
//                 Model = FurtherContact;
//                 break;
//             default:
//                 return res.status(400).json({ error: 'Invalid collection name' });
//         }

//         console.log('Updating contacts for candidate ID:', candidateId);

//         const updatePromises = updatedContacts.map(async (updatedContact) => {
//             const { _id, ...data } = updatedContact;

//             if (!_id) {
//                 console.log('Adding new contact for candidate ID:', candidateId, 'with data:', data);
//                 const newContact = new Model({ candidate_id: candidateId, ...data });
//                 const result = await newContact.save();
//                 console.log('Add result:', result);
//                 return result;
//             } else {
//                 console.log(`Updating contact with ID: ${_id} for candidate ID: ${candidateId} with data:`, data);
//                 const result = await Model.findByIdAndUpdate(
//                     _id,
//                     data,
//                     { new: true }
//                 );
//                 console.log('Update result:', result);
//                 return result;
//             }
//         });

//         const updatedResults = await Promise.all(updatePromises);

//         console.log('Updated results:', updatedResults);

//         res.json(updatedResults);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: 'Server error' });
//     }
// };

// module.exports = { FurtherContactUpdate };


// last code

// const mongoose = require('mongoose');
// const FurtherContact = require('../models/furthercontacts'); // Adjust path as needed

// const FurtherContactUpdate = async (req, res) => {
//     const { collectionName, candidateId, updatedContacts, deletedContactIds } = req.body;

//     try {
//         let Model;
//         switch (collectionName) {
//             case 'furtherContacts':
//                 Model = FurtherContact;
//                 break;
//             default:
//                 return res.status(400).json({ error: 'Invalid collection name' });
//         }

//         console.log('Updating contacts for candidate ID:', candidateId);

//         // Step 1: Perform deletion
//         const deletePromises = deletedContactIds.map(async (id) => {
//             console.log(`Deleting contact with ID: ${id}`);
//             return await Model.findByIdAndDelete(id);
//         });

//         // Step 2: Perform updates
//         const updatePromises = updatedContacts.map(async (contact) => {
//             const { _id, ...data } = contact;

//             if (!_id) {
//                 console.log('Adding new contact for candidate ID:', candidateId, 'with data:', data);
//                 const newContact = new Model({ candidate_id: candidateId, ...data });
//                 return await newContact.save();
//             } else {
//                 console.log(`Updating contact with ID: ${_id} for candidate ID: ${candidateId} with data:`, data);
//                 return await Model.findByIdAndUpdate(
//                     _id,
//                     data,
//                     { new: true }
//                 );
//             }
//         });

//         // Execute all promises
//         const deleteResults = await Promise.all(deletePromises);
//         const updateResults = await Promise.all(updatePromises);

//         const allResults = [...deleteResults, ...updateResults];
//         console.log('All operations results:', allResults);

//         res.json(allResults);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: 'Server error' });
//     }
// };

// module.exports = { FurtherContactUpdate };



const mongoose = require('mongoose');
const FurtherContact = require('../models/furthercontacts'); // Adjust path as needed

const FurtherContactUpdate = async (req, res) => {
    const {
        collectionName,
        candidateId,
        updatedContacts = [], // Default to empty array if not provided
        deletedContactIds = [] // Default to empty array if not provided
    } = req.body;

    try {
        let Model;
        switch (collectionName) {
            case 'furtherContacts':
                Model = FurtherContact;
                break;
            default:
                return res.status(400).json({ error: 'Invalid collection name' });
        }

        console.log('Updating contacts for candidate ID:', candidateId);

        // Step 1: Perform deletion
        const deletePromises = deletedContactIds.map(async (id) => {
            console.log(`Deleting contact with ID: ${id}`);
            return await Model.findByIdAndDelete(id);
        });

        // Step 2: Perform updates
        const updatePromises = updatedContacts.map(async (contact) => {
            const { _id, ...data } = contact;

            if (!_id) {
                console.log('Adding new contact for candidate ID:', candidateId, 'with data:', data);
                const newContact = new Model({ candidate_id: candidateId, ...data });
                return await newContact.save();
            } else {
                console.log(`Updating contact with ID: ${_id} for candidate ID: ${candidateId} with data:`, data);
                return await Model.findByIdAndUpdate(
                    _id,
                    data,
                    { new: true }
                );
            }
        });

        // Execute all promises
        const deleteResults = await Promise.all(deletePromises);
        const updateResults = await Promise.all(updatePromises);

        const allResults = [...deleteResults, ...updateResults];
        console.log('All operations results:', allResults);

        res.json(allResults);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { FurtherContactUpdate };

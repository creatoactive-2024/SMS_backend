

// const express = require('express');
// const router = express.Router();
// const mongoose = require('mongoose');

// // Assuming you've already set up your Mongoose connection and models
// const Class = require('../../models/classes'); // Replace with your Class model import

// // Controller function to get weekdays based on course name and level
// const getWeekdays = async (req, res) => {
//     try {
//         const { courseName, level } = req.body;

//         if (!courseName || !level) {
//             return res.status(400).json({ error: 'Course name and level are required' });
//         }

//         // Find class matching the given course name and level within the courses array
//         const classData = await Class.findOne({
//             'courses.0': { $exists: true }, // Ensures there's at least one element in the courses array
//             'courses': courseName,  // Matches the courseName in the courses array
//             'level': level  // Matches the level field directly in the document
//         });

//         if (!classData) {
//             return res.status(404).json({ error: 'No matching class found' });
//         }

//         // Extract weekdays from the matched class
//         const weekdays = classData.weekdays;

//         res.json(weekdays);
//     } catch (error) {
//         console.error('Error fetching weekdays:', error);
//         res.status(500).json({ error: 'Internal server error' });
//     }
// };

// module.exports = {
//     getWeekdays
// };


const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Assuming you've already set up your Mongoose connection and models
const Class = require('../../models/classes'); // Replace with your Class model import

// Controller function to get weekdays based on course name (without level)
const getWeekdays = async (req, res) => {
    try {
        const { courseName } = req.body;

        if (!courseName) {
            return res.status(400).json({ error: 'Course name is required' });
        }

        // Find class matching the given course name within the courses array
        const classData = await Class.findOne({
            'courses.0': { $exists: true }, // Ensures there's at least one element in the courses array
            'courses': courseName  // Matches the courseName in the courses array
        });

        if (!classData) {
            return res.status(404).json({ error: 'No matching class found' });
        }

        // Extract weekdays from the matched class
        const weekdays = classData.weekdays;

        res.json(weekdays);
    } catch (error) {
        console.error('Error fetching weekdays:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    getWeekdays
};


// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/dummyclasses');
// const Classrooms = require('../models/classrooms');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleDummyClassData = async (req, res) => {
//   try {
//     // Get all data from classes collection
//     const allClasses = await Classes.find().exec();

//     // Initialize schedules object
//     const schedules = {};

//     // Loop through each class to populate the schedules object
//     for (const cls of allClasses) {
//       const startDate = new Date(cls.start_date);
//       const endDate = new Date(startDate);
//       endDate.setDate(endDate.getDate() + (cls.weeks * 7)); // Calculate end date based on number of weeks

//       // Loop through each day from start date to end date and add class data for the weekdays
//       while (startDate <= endDate) {
//         const weekday = startDate.toLocaleDateString('en-US', { weekday: 'long' });
//         if (cls.weekdays.includes(weekday)) {
//           const currentDate = startDate.toISOString().split('T')[0]; // Get current date in YYYY-MM-DD format

//           // Loop through each room in the class and populate the schedules object accordingly
//           for (const room of cls.classrooms) {
//             const roomTitle = room; // Assuming room is a string representing the room title

//             // Fetch max capacity for this room from Classrooms collection
//             const roomData = await Classrooms.findOne({ title: roomTitle }).exec();
//             const maxCapacity = roomData ? roomData.class_max_students : 0; // Default to 0 if room data not found

//             // Check if the date exists in the schedules object, if not, initialize it
//             if (!schedules[currentDate]) {
//               schedules[currentDate] = {};
//             }

//             // Check if the room schedule exists for the date, if not, initialize it
//             if (!schedules[currentDate][roomTitle]) {
//               schedules[currentDate][roomTitle] = { max_capacity: maxCapacity, schedule: {} };
//             }

//             const timeRange = `${cls.from}-${cls.end}`;

//             // Check if the time range schedule exists for the room, if not, initialize it
//             if (!schedules[currentDate][roomTitle].schedule[timeRange]) {
//               schedules[currentDate][roomTitle].schedule[timeRange] = [];
//             }

//             // Push the class details into the room schedule for the time range
//             schedules[currentDate][roomTitle].schedule[timeRange].push({
//               subject: cls.class_name,
//               class_level: cls.level,
//               weeks: cls.weeks,
//               dummy_class_id: cls._id,
//               original_class_id: cls.class_id,
//               weekdays: cls.weekdays,
//               courses: cls.courses,
//               teacher: cls.teacher,
//               students: [], // Add students data if available in your model
//             });
//           }
//         }
//         startDate.setDate(startDate.getDate() + 1); // Move to the next day
//       }
//     }

//     res.json({ success: true, schedules });
//   } catch (error) {
//     console.error('Error fetching class data:', error);
//     res.status(500).json({ success: false, message: 'Error fetching class data' });
//   }
// };

// module.exports = {
//     getScheduleDummyClassData
// };





// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/dummyclasses');
// const Classrooms = require('../models/classrooms');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleDummyClassData = async (req, res) => {
//   try {
//     // Get all data from classes collection
//     const allClasses = await Classes.find().exec();

//     // Initialize schedules object
//     const schedules = {};

//     // Loop through each class to populate the schedules object
//     for (const cls of allClasses) {
//       // Loop through each room in the class and populate the schedules object accordingly
//       for (const room of cls.classrooms) {
//         const roomTitle = room; // Assuming room is a string representing the room title

//         // Fetch max capacity for this room from Classrooms collection
//         const roomData = await Classrooms.findOne({ title: roomTitle }).exec();
//         const maxCapacity = roomData ? roomData.class_max_students : 0; // Default to 0 if room data not found

//         // Check if the room schedule exists in the schedules object, if not, initialize it
//         if (!schedules[roomTitle]) {
//           schedules[roomTitle] = { max_capacity: null, schedule: {} };
//         }

//         const timeRange = `${cls.from}-${cls.end}`;

//         // Check if the time range schedule exists for the room, if not, initialize it
//         if (!schedules[roomTitle].schedule[timeRange]) {
//           schedules[roomTitle].schedule[timeRange] = [];
//         }

//         // Push the class details into the room schedule for the time range
//         schedules[roomTitle].schedule[timeRange].push({
//           subject: cls.class_name,
//           class_level: cls.level,
//           weeks: cls.weeks,
//           dummy_class_id: cls._id,
//           original_class_id: cls.class_id,
//           weekdays: cls.weekdays,
//           courses: cls.courses,
//           teacher: null,
//           students: [], // Add students data if available in your model
//         });
//       }
//     }

//     res.json({ success: true, schedules });
//   } catch (error) {
//     console.error('Error fetching class data:', error);
//     res.status(500).json({ success: false, message: 'Error fetching class data' });
//   }
// };

// module.exports = {
//   getScheduleDummyClassData
// };






const express = require('express');
const router = express.Router();
const Classes = require('../models/dummyclasses');
const Classrooms = require('../models/classrooms');

// GET endpoint to fetch data from classes collection and related classrooms data
const getScheduleDummyClassData = async (req, res) => {
  try {
    // Get all data from classes collection
    const allClasses = await Classes.find().exec();

    // Initialize schedules object
    const schedules = {};

    let position = 0; // Initialize position counter

    // Loop through each class to populate the schedules object
    for (const cls of allClasses) {
      const timeRange = `${cls.from}-${cls.end}`;

      // Check if the time range schedule exists in the schedules object, if not, initialize it
      if (!schedules[`position ${position}`]) {
        schedules[`position ${position}`] = { max_capacity: null, schedule: {} };
      }

      // Check if the time range schedule exists for the position, if not, initialize it
      if (!schedules[`position ${position}`].schedule[timeRange]) {
        schedules[`position ${position}`].schedule[timeRange] = [];
      }

      // Push the class details into the position schedule for the time range
      schedules[`position ${position}`].schedule[timeRange].push({
        subject: cls.class_name,
        class_level: cls.level,
        weeks: cls.weeks,
        dummy_class_id: cls._id,
        original_class_id: cls.class_id,
        weekdays: cls.weekdays,
        courses: cls.courses,
        teacher: null,
        students: [], // Add students data if available in your model
      });

      position++; // Increment position counter
    }

    res.json({ success: true, schedules });
  } catch (error) {
    console.error('Error fetching class data:', error);
    res.status(500).json({ success: false, message: 'Error fetching class data' });
  }
};

module.exports = {
  getScheduleDummyClassData
};


























// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/dummyclasses');
// const Classrooms = require('../models/classrooms');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleDummyClassData = async (req, res) => {
//   try {
//     // Get all data from classes collection
//     const allClasses = await Classes.find().exec();

//     // Initialize schedules array
//     const schedules = [];

//     // Loop through each class to populate the schedules array
//     for (let i = 0; i < allClasses.length; i++) {
//       const cls = allClasses[i];

//       // Fetch max capacity for this class from Classrooms collection (assuming max_capacity is same for all classes)
//       const roomData = await Classrooms.findOne().exec();
//       const maxCapacity = roomData ? roomData.class_max_students : 0; // Default to 0 if room data not found

//       // Push the class details into the schedules array
//       schedules.push({
//         position: i,
//         subject: cls.class_name,
//         class_level: cls.level,
//         weeks: cls.weeks,
//         dummy_class_id: cls._id,
//         original_class_id: cls.class_id,
//         weekdays: cls.weekdays,
//         courses: cls.courses,
//         teacher: null,
//         students: [], // Add students data if available in your model
//       });
//     }

//     res.json({ success: true, schedules });
//   } catch (error) {
//     console.error('Error fetching class data:', error);
//     res.status(500).json({ success: false, message: 'Error fetching class data' });
//   }
// };

// module.exports = {
//   getScheduleDummyClassData
// };












// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/dummyclasses');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleDummyClassData = async (req, res) => {
//   try {
//     // Get all data from classes collection
//     const allClasses = await Classes.find().exec();

//     // Initialize schedules object
//     const schedules = {};

//     // Track original_class_id to avoid repetition
//     const processedOriginalClassIds = new Set();

//     // Loop through each class to populate the schedules object
//     for (const cls of allClasses) {
//       // Check if the original_class_id has already been processed
//       if (!processedOriginalClassIds.has(cls.class_id)) {
//         const startDate = new Date(cls.start_date);
//         const endDate = new Date(startDate);
//         endDate.setDate(endDate.getDate() + (cls.weeks * 7)); // Calculate end date based on number of weeks

//         // Loop through each day from start date to end date and add class data
//         while (startDate <= endDate) {
//           const currentDate = startDate.toISOString().split('T')[0]; // Get current date in YYYY-MM-DD format

//           // Check if the date exists in the schedules object, if not, initialize it
//           if (!schedules[currentDate]) {
//             schedules[currentDate] = {};
//           }

//           // Loop through each room in the class and populate the schedules object accordingly
//           for (const room of cls.classrooms) {
//             const roomTitle = room; // Assuming room is a string representing the room title

//             // Fetch max capacity for this room from Classrooms collection
//             const roomData = await Classrooms.findOne({ title: roomTitle }).exec();
//             const maxCapacity = roomData ? roomData.class_max_students : 0; // Default to 0 if room data not found

//             // Check if the room schedule exists for the date, if not, initialize it
//             if (!schedules[currentDate][roomTitle]) {
//               schedules[currentDate][roomTitle] = { max_capacity: maxCapacity, schedule: {} };
//             }

//             const timeRange = `${cls.from}-${cls.end}`;

//             // Check if the time range schedule exists for the room, if not, initialize it
//             if (!schedules[currentDate][roomTitle].schedule[timeRange]) {
//               schedules[currentDate][roomTitle].schedule[timeRange] = [];
//             }

//             // Push the class details into the room schedule for the time range
//             schedules[currentDate][roomTitle].schedule[timeRange].push({
//               subject: cls.class_name,
//               class_level: cls.level,
//               weeks: cls.weeks,
//               dummy_class_id: cls._id,
//               original_class_id: cls.class_id,
//               courses: cls.courses,
//               teacher: cls.teacher,
//               students: [], // Add students data if available in your model
//             });

//             // Break the loop after adding class data once for the original_class_id
//             break;
//           }

//           startDate.setDate(startDate.getDate() + 1); // Move to the next day
//         }

//         processedOriginalClassIds.add(cls.class_id); // Mark original_class_id as processed
//       }
//     }

//     res.json({ success: true, schedules });
//   } catch (error) {
//     console.error('Error fetching class data:', error);
//     res.status(500).json({ success: false, message: 'Error fetching class data' });
//   }
// };

// module.exports = {
//   getScheduleDummyClassData
// };

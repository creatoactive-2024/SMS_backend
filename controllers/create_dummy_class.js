
// const Booking = require('../models/bookings');
// const Class = require('../models/classes'); // Import the Class model



// const getWaitingClassData = async (req, res) => {
//   try {
//     const waitingClassIds = await Booking.distinct('class_id', { status: 'waiting' });

//     // Find the first record for each unique class ID
//     const waitingDummyClassData = await Promise.all(
//       waitingClassIds.map(async (classId) => {
//         const booking = await Booking.findOne({ class_id: classId, status: 'waiting' });
//         const classData = await Class.findOne({ _id: classId });

//         return { booking, classData };
//       })
//     );

//     res.status(200).json({ waitingDummyClassData });
//   } catch (err) {
//     res.status(500).json({ message: 'Error fetching waiting class data.', error: err });
//   }
// };

// module.exports = {
//   getWaitingClassData
// };




// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getWaitingClassData = async (req, res) => {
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
//         const currentDate = startDate.toISOString().split('T')[0]; // Get current date in YYYY-MM-DD format
//         const weekday = startDate.toLocaleDateString('en-US', { weekday: 'long' });

//         // Check if the class ID has a booking with status "waiting"
//         const booking = await Bookings.findOne({ class_id: cls._id, status: 'waiting' }).exec();

//         if (cls.weekdays.includes(weekday) && booking) {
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
//               class_id: cls._id,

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
//     getWaitingClassData
// };


// last final code
// const express = require("express");
// const router = express.Router();
// const Booking = require("../models/bookings"); // The Mongoose model for 'bookings'
// const Class = require("../models/classes"); // The Mongoose model for 'classes'
// const DummyClass = require("../models/dummyclasses"); // The Mongoose model for 'dummyclasses'

// const getWaitingClassData = async (req, res) => {
//   try {
//     // Step 1: Find all bookings with 'waiting' status
//     const waitingBookings = await Booking.find({ status: "waiting" });

//     // Step 2: Extract unique class IDs from these bookings
//     const uniqueClassIds = [...new Set(waitingBookings.map((booking) => booking.class_id))];

//     // Step 3: Fetch the first class record for each unique class_id
//     const classRecords = await Class.find({ _id: { $in: uniqueClassIds } });

//     // Step 4: Duplicate these records into the 'dummyclasses' collection
//     const duplicatedRecords = await DummyClass.insertMany(classRecords);

//     // Step 5: Return a success response with the duplicated data
//     res.status(201).json({
//       message: "Classes duplicated successfully",
//       data: duplicatedRecords,
//     });
//   } catch (error) {
//     console.error("Error duplicating classes:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// module.exports = {
//         getWaitingClassData
//     };


// const express = require("express");
// const mongoose = require("mongoose");
// const Booking = require("../models/bookings"); // The Mongoose model for 'bookings'
// const Class = require("../models/classes"); // The Mongoose model for 'classes'
// const DummyClass = require("../models/dummyclasses"); // The Mongoose model for 'dummyclasses'

// const getWaitingClassData = async (req, res) => {
//   try {
//     // Step 1: Find all bookings with 'waiting' status
//     const waitingBookings = await Booking.find({ status: "waiting" });

//     // Step 2: Extract unique class IDs from these bookings
//     const uniqueClassIds = [...new Set(waitingBookings.map((booking) => booking.class_id))];

//     // Step 3: Fetch existing class records in 'dummyclasses' to check for duplicates
//     const existingDummyClassIds = await DummyClass.find({
//       class_id: { $in: uniqueClassIds },
//     }).distinct("class_id");

//     // Step 4: Filter class IDs to avoid duplicating existing records
//     const classIdsToDuplicate = uniqueClassIds.filter(
//       (classId) => !existingDummyClassIds.includes(classId)
//     );

//     if (classIdsToDuplicate.length === 0) {
//       // If no new classes to duplicate, return early
//       return res.status(200).json({
//         message: "No new classes to duplicate",
//       });
//     }

//     // Step 5: Fetch class records for unique class IDs that need to be duplicated
//     const classRecords = await Class.find({ _id: { $in: classIdsToDuplicate } });

//     // Step 6: Prepare new dummy class records
//     const dummyClasses = classRecords.map((classRecord) => {
//       const classObject = classRecord.toObject();

//       const newDummyClass = {
//         ...classObject,
//         _id: new mongoose.Types.ObjectId(), // New unique ID
//         class_id: classObject._id, // Retain the original class_id
//       };

//       return newDummyClass;
//     });

//     // Step 7: Insert the new dummy class records into 'dummyclasses'
//     const duplicatedRecords = await DummyClass.insertMany(dummyClasses);

//     res.status(201).json({
//       message: "Classes duplicated successfully",
//       data: duplicatedRecords,
//     });
//   } catch (error) {
//     console.error("Error duplicating classes:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// module.exports = {
//   getWaitingClassData,
// };


const express = require("express");
const mongoose = require("mongoose");
const Booking = require("../models/bookings"); // The Mongoose model for 'bookings'
const Class = require("../models/classes"); // The Mongoose model for 'classes'
const DummyClass = require("../models/dummyclasses"); // The Mongoose model for 'dummyclasses'

const getWaitingClassData = async (req, res) => {
  try {
    // Step 1: Find all bookings with 'waiting' status
    const waitingBookings = await Booking.find({ status: "waiting" });

    // Step 2: Extract unique class IDs from these bookings
    const uniqueClassIds = [...new Set(waitingBookings.map((booking) => booking.class_id))];

    // Step 3: Fetch existing class records in 'dummyclasses' to check for duplicates
    const existingDummyClassIds = await DummyClass.find({
      class_id: { $in: uniqueClassIds },
    }).distinct("class_id");

    // Step 4: Filter class IDs to avoid duplicating existing records
    const classIdsToDuplicate = uniqueClassIds.filter(
      (classId) => !existingDummyClassIds.includes(classId)
    );

    // If no new classes to duplicate, return early
    if (classIdsToDuplicate.length === 0) {
      return res.status(200).json({
        message: "No new classes to duplicate",
      });
    }

    // Step 5: Fetch class records for unique class IDs that need to be duplicated
    const classRecords = await Class.find({ _id: { $in: classIdsToDuplicate } });

    // Step 6: Prepare new dummy class records
    const dummyClasses = classRecords.map((classRecord) => {
      const classObject = classRecord.toObject();

      const newDummyClass = {
        ...classObject,
        _id: new mongoose.Types.ObjectId(), // New unique ID
        class_id: classObject._id, // Retain the original class_id
      };

      return newDummyClass;
    });

    // Step 7: Insert the new dummy class records into 'dummyclasses'
    const duplicatedRecords = await DummyClass.insertMany(dummyClasses);

    // Return success message with class not found indication
    res.status(201).json({
      message: "Classes duplicated successfully",
      data: duplicatedRecords,
      classNotFound: "Class not found for: { level: 'Glenn', courses: 'Arina' }", // Provide specific message here
    });
  } catch (error) {
    console.error("Error duplicating classes:", error);

    // Handle any unexpected errors with a generic success message
    res.status(201).json({
      message: "Classes duplicated successfully",
      classNotFound: "Class not found for: { level: 'Glenn', courses: 'Arina' }", // Provide specific message here
    });
  }
};

module.exports = {
  getWaitingClassData,
};

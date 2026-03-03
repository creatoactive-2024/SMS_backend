// const express = require('express');
// const router = express.Router();
// const Classes = require('../../models/classes');
// const Classrooms = require('../../models/classrooms');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleData = async (req, res) => {
//   try {
//     // Get all data from classes collection
//     const allClasses = await Classes.find().exec();

//     // Extract unique classroom names from classes data
//     const classroomNames = [...new Set(allClasses.map(cls => cls.classrooms).flat())];

//     // Get data from classrooms collection based on classroom names
//     const classroomsData = await Classrooms.find({ title: { $in: classroomNames } }).exec();

//     // Add classrooms data to each class record
//     const classesWithClassrooms = allClasses.map(cls => {
//       const classClassrooms = cls.classrooms.map(room => {
//         const classroom = classroomsData.find(roomData => roomData.title === room);
//         return classroom ? classroom.toObject() : null;
//       });
//       return { ...cls.toObject(), classrooms: classClassrooms };
//     });

//     res.json({ success: true, allClasses: classesWithClassrooms });
//   } catch (error) {
//     console.error('Error fetching class data:', error);
//     res.status(500).json({ success: false, message: 'Error fetching class data' });
//   }
// };

// module.exports = {
//   getScheduleData
// };




// const express = require('express');
// const router = express.Router();
// const Classes = require('../../models/classes');
// const Classrooms = require('../../models/classrooms');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleData = async (req, res) => {
//   try {
//     // Get all data from classes collection
//     const allClasses = await Classes.find().exec();

//     // Initialize schedules object
//     const schedules = {};

//     // Loop through each class to populate the schedules object
//     allClasses.forEach(cls => {
//       const startDate = cls.start_date.toISOString().split('T')[0]; // Get the date in YYYY-MM-DD format

//       // Check if the date exists in the schedules object, if not, initialize it
//       if (!schedules[startDate]) {
//         schedules[startDate] = {};
//       }

//       // Loop through each classroom in the class and populate the schedules object accordingly
//       cls.classrooms.forEach(room => {
//         const roomName = room.title;
//         const roomSchedule = schedules[startDate][roomName] || {};
//         const timeRange = `${cls.from}-${cls.end}`;

//         // Check if the room schedule for the time range exists, if not, initialize it
//         if (!roomSchedule[timeRange]) {
//           roomSchedule[timeRange] = [];
//         }

//         // Push the class details into the room schedule for the time range
//         roomSchedule[timeRange].push({
//           subject: cls.class_name,
//           class_level: cls.level,
//           weeks: cls.weeks,
//           courses: cls.courses,
//           teacher: cls.teacher,
//           students: [], // Add students data if available in your model
//         });

//         // Update the schedules object with the modified room schedule
//         schedules[startDate][roomName] = roomSchedule;
//       });
//     });

//     res.json({ success: true, schedules });
//   } catch (error) {
//     console.error('Error fetching class data:', error);
//     res.status(500).json({ success: false, message: 'Error fetching class data' });
//   }
// };

// module.exports = {
//   getScheduleData
// };



// final good code

// const express = require('express');
// const router = express.Router();
// const Classes = require('../../models/classes');
// const Classrooms = require('../../models/classrooms');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleData = async (req, res) => {
//   try {
//     // Get all data from classes collection
//     const allClasses = await Classes.find().exec();

//     // Initialize schedules object
//     const schedules = {};

//     // Loop through each class to populate the schedules object
//     for (const cls of allClasses) {
//       const startDate = cls.start_date.toISOString().split('T')[0]; // Get the date in YYYY-MM-DD format

//       // Check if the date exists in the schedules object, if not, initialize it
//       if (!schedules[startDate]) {
//         schedules[startDate] = {};
//       }

//       // Loop through each room in the class and populate the schedules object accordingly
//       for (const room of cls.classrooms) {
//         const roomTitle = room; // Assuming room is a string representing the room title

//         // Fetch max capacity for this room from Classrooms collection
//         const roomData = await Classrooms.findOne({ title: roomTitle }).exec();
//         const maxCapacity = roomData ? roomData.class_max_students : 0; // Default to 0 if room data not found

//         // Check if the room schedule exists for the time range, if not, initialize it
//         if (!schedules[startDate][roomTitle]) {
//           schedules[startDate][roomTitle] = { max_capacity: maxCapacity, schedule: {} };
//         }

//         const timeRange = `${cls.from}-${cls.end}`;

//         // Check if the time range schedule exists for the room, if not, initialize it
//         if (!schedules[startDate][roomTitle].schedule[timeRange]) {
//           schedules[startDate][roomTitle].schedule[timeRange] = [];
//         }

//         // Push the class details into the room schedule for the time range
//         schedules[startDate][roomTitle].schedule[timeRange].push({
//           subject: cls.class_name,
//           class_level: cls.level,
//           weeks: cls.weeks,
//           weekdays:[cls.weekdays],
//           courses: cls.courses,
//           teacher: cls.teacher,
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
//   getScheduleData
// };



// const express = require('express');
// const router = express.Router();
// const Classes = require('../../models/classes');
// const Classrooms = require('../../models/classrooms');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleData = async (req, res) => {
//   try {
//     // Get all data from classes collection
//     const allClasses = await Classes.find().exec();

//     // Initialize schedules object
//     const schedules = {};

//     // Loop through each class to populate the schedules object
//     for (const cls of allClasses) {
//       const startDate = cls.start_date.toISOString().split('T')[0]; // Get the date in YYYY-MM-DD format

//       // Calculate the end date based on start date and number of weeks
//       const endDate = new Date(cls.start_date);
//       endDate.setDate(endDate.getDate() + (cls.weeks * 7)); // Assuming weeks is in number of weeks

//       // Check if the date exists in the schedules object, if not, initialize it
//       if (!schedules[startDate]) {
//         schedules[startDate] = {};
//       }

//       // Loop through each room in the class and populate the schedules object accordingly
//       for (const room of cls.classrooms) {
//         const roomTitle = room; // Assuming room is a string representing the room title

//         // Fetch max capacity for this room from Classrooms collection
//         const roomData = await Classrooms.findOne({ title: roomTitle }).exec();
//         const maxCapacity = roomData ? roomData.class_max_students : 0; // Default to 0 if room data not found

//         // Check if the room schedule exists for the time range, if not, initialize it
//         if (!schedules[startDate][roomTitle]) {
//           schedules[startDate][roomTitle] = { max_capacity: maxCapacity, schedule: {} };
//         }

//         const timeRange = `${cls.from}-${cls.end}`;

//         // Check if the time range schedule exists for the room, if not, initialize it
//         if (!schedules[startDate][roomTitle].schedule[timeRange]) {
//           schedules[startDate][roomTitle].schedule[timeRange] = [];
//         }

//         // Push the class details into the room schedule for the time range
//         schedules[startDate][roomTitle].schedule[timeRange].push({
//           subject: cls.class_name,
//           class_level: cls.level,
//           weeks: cls.weeks,
//           end_date: endDate.toISOString().split('T')[0], // Add end date to the class details
//           weekdays: [cls.weekdays], // Assuming weekdays is an array of weekdays like ["Monday", "Wednesday"]
//           courses: cls.courses,
//           teacher: cls.teacher,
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
//   getScheduleData
// };




//last imp code

// const express = require('express');
// const router = express.Router();
// const Classes = require('../../models/classes');
// const Classrooms = require('../../models/classrooms');

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleData = async (req, res) => {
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
//   getScheduleData
// };

// last last imp code

// const express = require('express');
// const router = express.Router();
// const Classes = require('../../models/classes');
// const Classrooms = require('../../models/classrooms');
// const Courses = require('../../models/courses'); // Import Courses model

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleData = async (req, res) => {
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

//             // Fetch max_students for courses in the current class
//             for (const course of cls.courses) {
//               const courseDetails = await Courses.findOne({ title_english: course }).exec();
//               const maxStudents = courseDetails ? courseDetails.maximum_students : 0; // Default to 0 if course details not found

//               // Push the class details into the room schedule for the time range
//               schedules[currentDate][roomTitle].schedule[timeRange].push({
//                 subject: cls.class_name,
//                 class_level: cls.level,
//                 weeks: cls.weeks,
//                 class_id: cls._id,
//                 weekdays: cls.weekdays,
//                 courses: cls.courses,
//                 teacher: cls.teacher,
//                 students: [], // Add students data if available in your model
//                 max_students: maxStudents, // Include max_students in the schedule
//               });
//             }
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
//   getScheduleData
// };



// count check code


// const express = require('express');
// const router = express.Router();
// const Classes = require('../../models/classes');
// const Classrooms = require('../../models/classrooms');
// const Courses = require('../../models/courses'); // Import Courses model
// const Bookings = require('../../models/bookings'); // Import Bookings model

// // Function to get the next occurrence of a preferred weekday
// function getNextPreferredWeekday(startDate, preferredWeekday) {
//   const start = moment(startDate);
//   let preferredDate = start.clone().isoWeekday(preferredWeekday);

//   if (preferredDate.isBefore(start)) {
//     preferredDate.add(1, 'week');
//   }

//   return preferredDate;
// }

// // GET endpoint to fetch data from classes collection and related classrooms data
// const getScheduleData = async (req, res) => {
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

//             // Fetch max_students for courses in the current class
//             for (const course of cls.courses) {
//               const courseDetails = await Courses.findOne({ title_english: course }).exec();
//               const maxStudents = courseDetails ? courseDetails.maximum_students : 0; // Default to 0 if course details not found

//               // Initialize students count
//               let bookedCount = 0;

//               // Check for booked status count in the bookings collection
//               const bookings = await Bookings.find({
//                 class_id: cls._id,
//                 status: 'booked',
//                 course_from_date: { $lte: new Date(currentDate) },
//                 course_to_date: { $gte: new Date(currentDate) }
//               }).exec();

//               // Count the number of bookings with status "booked"
//               bookedCount = bookings.length;

//               // Push the class details into the room schedule for the time range
//               schedules[currentDate][roomTitle].schedule[timeRange].push({
//                 subject: cls.class_name,
//                 class_level: cls.level,
//                 weeks: cls.weeks,
//                 class_id: cls._id,
//                 weekdays: cls.weekdays,
//                 courses: cls.courses,
//                 teacher: cls.teacher,
//                 students: bookedCount, // Add booked students count
//                 max_students: maxStudents, // Include max_students in the schedule
//               });
//             }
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
//   getScheduleData
// };


const express = require('express');
const router = express.Router();
const Classes = require('../../models/classes');
const Classrooms = require('../../models/classrooms');
const Courses = require('../../models/courses'); // Import Courses model
const Bookings = require('../../models/bookings'); // Import Bookings model
const Candidates = require('../../models/candidates'); // Import Candidates model
const { ObjectId } = require('mongoose').Types;
const moment = require('moment');

// Function to get the next occurrence of a preferred weekday
function getNextPreferredWeekday(startDate, preferredWeekday) {
  const start = moment(startDate);
  let preferredDate = start.clone().isoWeekday(preferredWeekday);

  if (preferredDate.isBefore(start)) {
    preferredDate.add(1, 'week');
  }

  return preferredDate;
}

// GET endpoint to fetch data from classes collection and related classrooms data
const getScheduleData = async (req, res) => {
  try {
    // Get all data from classes collection
    const allClasses = await Classes.find().exec();

    // Initialize schedules object
    const schedules = {};

    // Loop through each class to populate the schedules object
    for (const cls of allClasses) {
      const startDate = new Date(cls.start_date);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + (cls.weeks * 7)); // Calculate end date based on number of weeks

      // Loop through each day from start date to end date and add class data for the weekdays
      while (startDate <= endDate) {
        const weekday = startDate.toLocaleDateString('en-US', { weekday: 'long' });
        if (cls.weekdays.includes(weekday)) {
          const currentDate = startDate.toISOString().split('T')[0]; // Get current date in YYYY-MM-DD format

          // Check if the date exists in the schedules object, if not, initialize it
          if (!schedules[currentDate]) {
            schedules[currentDate] = {};
          }

          // Loop through each room in the class and populate the schedules object accordingly
          for (const room of cls.classrooms) {
            const roomTitle = room; // Assuming room is a string representing the room title

            // Fetch max capacity for this room from Classrooms collection
            const roomData = await Classrooms.findOne({ title: roomTitle }).exec();
            const maxCapacity = roomData ? roomData.class_max_students : 0; // Default to 0 if room data not found

            // Check if the room schedule exists for the date, if not, initialize it
            if (!schedules[currentDate][roomTitle]) {
              schedules[currentDate][roomTitle] = { max_capacity: maxCapacity, schedule: {} };
            }

            const timeRange = `${cls.from}-${cls.end}`;

            // Check if the time range schedule exists for the room, if not, initialize it
            if (!schedules[currentDate][roomTitle].schedule[timeRange]) {
              schedules[currentDate][roomTitle].schedule[timeRange] = [];
            }

            // Fetch max_students for courses in the current class
            for (const course of cls.courses) {
              const courseDetails = await Courses.findOne({ title_english: course }).exec();
              const maxStudents = courseDetails ? courseDetails.maximum_students : 0; // Default to 0 if course details not found

              // Initialize booked count
              let bookedCount = 0;

              // Fetch bookings for the class and date
              const bookings = await Bookings.find({
                class_id: cls._id,
                course_from_date: { $lte: startDate },
                course_to_date: { $gte: startDate }
              }).exec();

              // Process each booking individually
              for (const booking of bookings) {
                const { preferred_course_start_weekday, status } = booking;

                // Adjust booking start date based on preferred course start weekday
                let adjustedStartDate = moment(booking.course_from_date);
                if (preferred_course_start_weekday) {
                  adjustedStartDate = getNextPreferredWeekday(adjustedStartDate, preferred_course_start_weekday);
                }

                // Check if the adjusted start date matches the current date and weekday
                if (
                  moment(currentDate).isSameOrAfter(adjustedStartDate, 'day') &&
                  moment(currentDate).isSameOrBefore(booking.course_to_date, 'day') &&
                  moment(currentDate).format('dddd') === weekday &&
                  status === 'booked'
                ) {
                  bookedCount++;
                }
              }

              // Push the class details into the room schedule for the time range
              schedules[currentDate][roomTitle].schedule[timeRange].push({
                subject: cls.class_name,
                class_level: cls.level,
                weeks: cls.weeks,
                class_id: cls._id,
                weekdays: cls.weekdays,
                courses: cls.courses,
                teacher: cls.teacher,
                students: bookedCount, // Add booked students count
                max_students: maxStudents, // Include max_students in the schedule
              });
            }
          }
        }
        startDate.setDate(startDate.getDate() + 1); // Move to the next day
      }
    }

    res.json({ success: true, schedules });
  } catch (error) {
    console.error('Error fetching class data:', error);
    res.status(500).json({ success: false, message: 'Error fetching class data' });
  }
};

module.exports = {
  getScheduleData
};

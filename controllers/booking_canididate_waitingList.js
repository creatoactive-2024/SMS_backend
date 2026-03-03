
  


// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// const CreateBookingData = async (req, res) => {
//   try {
//     const { level, courses, weeks } = req.body;
//     const classRecord = await Classes.findOne({ level, courses, weeks });
//     if (!classRecord) {
//       return res.status(404).json({ message: 'Class not found' });
//     }

//     const classroomsRecord = await Classrooms.findOne({ title: classRecord.classrooms });
//     if (!classroomsRecord) {
//       return res.status(404).json({ message: 'Classroom not found' });
//     }

//     const { class_max_students } = classroomsRecord;
//     console.log("classsrooms record",classroomsRecord);

//     const bookedCandidates = await Bookings.find({
//       level,
//       courses,
//       weeks,
//       classroom: classRecord.classrooms,
//       status: 'booked'
//     });

//     if (bookedCandidates.length >= class_max_students) {
//       await Bookings.create({
//         level,
//         courses,
//         weeks,
//         classroom: classRecord.classrooms, 
//         status: 'waiting',
//         teacher: null,
//         class_max_students: null
//       });

//       return res.status(200).json({ message: 'Booking added to waiting list' });
//     }

//     await Bookings.create({
//       level,
//       courses,
//       weeks,
//       classroom: classRecord.classrooms,
//       status: 'booked',
//       teacher: classRecord.teacher,
//       class_max_students,
//     });
// console.log("capacity", weeks);
//     res.status(200).json({ message: 'Booking successful' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   CreateBookingData
// };




// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// const CreateBookingData = async (req, res) => {
//   try {
//     const { level, courses, weeks, candidate_id } = req.body;
//     const classRecord = await Classes.findOne({ level, courses, weeks });
//     if (!classRecord) {
//       return res.status(404).json({ message: 'Class not found' });
//     }

//     const classroomsRecord = await Classrooms.findOne({ title: classRecord.classrooms });
//     if (!classroomsRecord) {
//       return res.status(404).json({ message: 'Classroom not found' });
//     }

//     const { class_max_students } = classroomsRecord;

//     const bookedCandidates = await Bookings.find({
//         candidate_id,
//       level,
//       courses,
//       weeks,
//       classroom: classRecord.classrooms,
//       status: 'booked'
//     });

//     if (bookedCandidates.length >= class_max_students) {
//       const waitingCandidates = await Bookings.find({
//         candidate_id,
//         level,
//         courses,
//         weeks,
//         classroom: classRecord.classrooms,
//         status: 'waiting'
//       });

//       if (waitingCandidates.length >= class_max_students) {
//         return res.status(400).json({ message: 'Class capacity full, cannot add to waiting list' });
//       }

//       await Bookings.create({
//         candidate_id,
//         level,
//         courses,
//         weeks,
//         classroom: classRecord.classrooms, 
//         status: 'waiting',
//         teacher: null,
//         class_max_students: null
//       });

//       return res.status(200).json({ message: 'Booking added to waiting list' });
//     }

//     await Bookings.create({
//         candidate_id,
//       level,
//       courses,
//       weeks,
//       classroom: classRecord.classrooms,
//       status: 'booked',
//       teacher: classRecord.teacher,
//       class_max_students,
//     });

//     res.status(200).json({ message: 'Booking successful' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   CreateBookingData
// };




// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// const CreateBookingData = async (req, res) => {
//   try {
//     const { level, courses, weeks, candidate_id } = req.body;
//     const classRecord = await Classes.findOne({ level, courses, weeks });
//     if (!classRecord) {
//       return res.status(404).json({ message: 'Class not found' });
//     }

//     const classroomsRecord = await Classrooms.findOne({ title: classRecord.classrooms });
//     if (!classroomsRecord) {
//       return res.status(404).json({ message: 'Classroom not found' });
//     }

//     const { class_max_students } = classroomsRecord;

//     // Count the number of booked candidates with matching conditions
//     const bookedCandidatesCount = await Bookings.countDocuments({
//       level,
//       courses,
//       weeks,
//       classroom: classRecord.classrooms,
//       status: 'booked'
//     });

//     // Check if the candidate with the same candidate_id and matching conditions is already booked
//     const existingBooking = await Bookings.findOne({
//       candidate_id,
//       level,
//       courses,
//       weeks,
//       classroom: classRecord.classrooms,
//     });

//     if (existingBooking) {
//       return res.status(400).json({ message: 'Candidate already booked for this class' });
//     }

//     if (bookedCandidatesCount >= class_max_students) {
//       await Bookings.create({
//         candidate_id,
//         level,
//         courses,
//         weeks,
//         classroom: classRecord.classrooms,
//         status: 'waiting',
//         teacher: null,
//         class_max_students: null
//       });

//       return res.status(200).json({ message: 'Booking added to waiting list' });
//     }

//     // Create a new booking if there is space in the class
//     const newBooking = await Bookings.create({
//       candidate_id,
//       level,
//       courses,
//       weeks,
//       classroom: classRecord.classrooms,
//       status: 'booked',
//       teacher: classRecord.teacher,
//       class_max_students
//     });

//     // Fetch the created booking data
//     const createdBooking = await Bookings.findOne({ _id: newBooking._id });

//     res.status(200).json({ message: 'Booking successful', booking: createdBooking });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   CreateBookingData
// };


//final code


// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// const CreateBookingData = async (req, res) => {
//   try {
//     const { level, courses, weeks, candidate_id } = req.body;
//     const classRecord = await Classes.findOne({ level, courses, weeks });
//     if (!classRecord) {
//       return res.status(404).json({ message: 'Class not found' });
//     }

//     const classroomsRecord = await Classrooms.findOne({ title: classRecord.classrooms });
//     if (!classroomsRecord) {
//       return res.status(404).json({ message: 'Classroom not found' });
//     }

//     const { class_max_students } = classroomsRecord;

//     // Get the unique class ID using class_name and its ID
//     // const classId = `${classRecord.class_name}_${classRecord._id}`;
//     const classId = `${classRecord._id}`;

//     // Count the number of booked candidates in this class
//     const bookedCandidatesCount = await Bookings.countDocuments({
//       class_id: classId,
//       status: 'booked'
//     });

//     // Check if the candidate with the same candidate_id and matching conditions is already booked
//     const existingBooking = await Bookings.findOne({
//       candidate_id,
//       class_id: classId,
//     });
// console.log("class_id", classId);
//     if (existingBooking) {
//       return res.status(400).json({ message: 'Candidate already booked for this class' });
//     }

//     if (bookedCandidatesCount >= class_max_students) {
//       await Bookings.create({
//         candidate_id,
//         level,
//       courses,
//       weeks,
//         class_id: classId,
//         status: 'waiting',
//         teacher: null,
//         classroom: classRecord.classrooms,
//         class_max_students: null
//       });

//       return res.status(200).json({ message: 'Booking added to waiting list' });
//     }

//     // Create a new booking if there is space in the class
//     const newBooking = await Bookings.create({
//       candidate_id,
//       level,
//       courses,
//       weeks,
//       class_id: classId,
//       status: 'booked',
//       classroom: classRecord.classrooms,
//       teacher: classRecord.teacher,
//       class_max_students
//     });

//     // Fetch the created booking data
//     const createdBooking = await Bookings.findOne({ _id: newBooking._id });

//     res.status(200).json({ message: 'Booking successful', booking: createdBooking });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   CreateBookingData
// };



//last updated final code...

// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// const CreateBookingData = async (req, res) => {
//   try {
//     const { level, courses, weeks, candidate_id } = req.body;
//     const classRecord = await Classes.findOne({ level, courses });
//     if (!classRecord) {
//       return res.status(404).json({ message: 'Class not found' });
//     }

//     const classroomsRecord = await Classrooms.findOne({ title: classRecord.classrooms });
//     if (!classroomsRecord) {
//       return res.status(404).json({ message: 'Classroom not found' });
//     }

//     const { class_max_students } = classroomsRecord;

//     // Get the unique class ID using class_name and its ID
//     // const classId = `${classRecord.class_name}_${classRecord._id}`;
//     const classId = `${classRecord._id}`;

//     // Count the number of booked candidates in this class
//     const bookedCandidatesCount = await Bookings.countDocuments({
//       class_id: classId,
//       status: 'booked'
//     });

//     // Check if the candidate with the same candidate_id and matching conditions is already booked
//     const existingBooking = await Bookings.findOne({
//       candidate_id,
//       class_id: classId,
//     });
// console.log("class_id", classId);
//     if (existingBooking) {
//       // return res.status(400).json({ message: 'Candidate already booked for this class' });
//       return res.status(200).json({ message: 'Candidate already booked for this class' });

//     }

//     if (bookedCandidatesCount >= class_max_students) {
//       await Bookings.create({
//         candidate_id,
//         level,
//       courses,
//       weeks,
//         class_id: classId,
//         status: 'waiting',
//         teacher: null,
//         classroom: classRecord.classrooms,
//         class_max_students: null
//       });

//       return res.status(200).json({ message: 'Booking added to waiting list' });
//     }

//     // Create a new booking if there is space in the class
//     const newBooking = await Bookings.create({
//       candidate_id,
//       level,
//       courses,
//       weeks,
//       class_id: classId,
//       status: 'booked',
//       classroom: classRecord.classrooms,
//       teacher: classRecord.teacher,
//       class_max_students
//     });

//     // Fetch the created booking data
//     const createdBooking = await Bookings.findOne({ _id: newBooking._id });

//     res.status(200).json({ message: 'Booking successful', booking: createdBooking });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   CreateBookingData
// };


//last final code

// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// const CreateBookingData = async (req, res) => {
//   try {
//     const { level, courses, weeks, candidate_id } = req.body;
//     const classRecord = await Classes.findOne({ level, courses });
//     const classroomsRecord = classRecord ? await Classrooms.findOne({ title: classRecord.classrooms }) : null;

//     // Check if class or classroom exists
//     if (!classRecord || !classroomsRecord) {
//       // Create a booking with waiting status if class or classroom not found
//       const newBooking = await Bookings.create({
//         candidate_id,
//         level,
//         courses,
//         weeks,
//         class_id: classRecord ? `${classRecord._id}` : null,
//         status: 'waiting',
//         teacher: classRecord ? classRecord.teacher : null,
//         classroom: classRecord ? classRecord.classrooms : null,
//         class_max_students: classroomsRecord ? classroomsRecord.class_max_students : null
//       });

//       // Fetch the created booking data
//       const createdBooking = await Bookings.findOne({ _id: newBooking._id });

//       return res.status(200).json({ message: 'Booking added to waiting list', booking: createdBooking });
//     }

//     const { class_max_students } = classroomsRecord;

//     // Get the unique class ID using class_name and its ID
//     // const classId = `${classRecord.class_name}_${classRecord._id}`;
//     const classId = `${classRecord._id}`;

//     // Count the number of booked candidates in this class
//     const bookedCandidatesCount = await Bookings.countDocuments({
//       class_id: classId,
//       status: 'booked'
//     });

//     // Check if the candidate with the same candidate_id and matching conditions is already booked
//     const existingBooking = await Bookings.findOne({
//       candidate_id,
//       class_id: classId,
//     });

//     if (existingBooking) {
//       return res.status(400).json({ message: 'Candidate already booked for this class' });
//     }

//     if (bookedCandidatesCount >= class_max_students) {
//       await Bookings.create({
//         candidate_id,
//         level,
//         courses,
//         weeks,
//         class_id: classId,
//         status: 'waiting',
//         teacher: classRecord.teacher,
//         classroom: classRecord.classrooms,
//         class_max_students
//       });

//       return res.status(200).json({ message: 'Booking added to waiting list' });
//     }

//     // Create a new booking if there is space in the class
//     const newBooking = await Bookings.create({
//       candidate_id,
//       level,
//       courses,
//       weeks,
//       class_id: classId,
//       status: 'booked',
//       classroom: classRecord.classrooms,
//       teacher: classRecord.teacher,
//       class_max_students
//     });

//     // Fetch the created booking data
//     const createdBooking = await Bookings.findOne({ _id: newBooking._id });

//     res.status(200).json({ message: 'Booking successful', booking: createdBooking });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   CreateBookingData
// };


// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// const CreateBookingData = async (req, res) => {
//   try {
//     const { level, courses, weeks, candidate_id } = req.body;
//     const classRecord = await Classes.findOne({ level, courses });

//     // Check if class exists
//     if (!classRecord) {
//       return res.status(200).json({ message: 'Class not found' });
//     }

//     const classroomsRecord = await Classrooms.findOne({ title: classRecord.classrooms });

//     // Check if classroom exists
//     if (!classroomsRecord) {
//       return res.status(200).json({ message: 'Classroom not found' });
//     }

//     const { class_max_students } = classroomsRecord;
//     const classId = `${classRecord._id}`;

//     // Check if the candidate is already booked or in waiting for this class
//     let existingBooking = await Bookings.findOne({
//       candidate_id,
//       class_id: classId,
//       $or: [
//         { status: 'booked' },
//         { status: 'waiting' }
//       ]
//     });

//     if (existingBooking) {
//       // Update the existing booking with new data
//       existingBooking.weeks = weeks;
//       await existingBooking.save();
//       return res.status(200).json({ message: 'Booking updated', booking: existingBooking });
//     }

//     // Count the number of booked candidates in this class
//     const bookedCandidatesCount = await Bookings.countDocuments({
//       class_id: classId,
//       status: 'booked'
//     });

//     if (bookedCandidatesCount >= class_max_students) {
//       // Create a waiting list booking if the class is full
//       const newBooking = await Bookings.create({
//         candidate_id,
//         level,
//         courses,
//         weeks,
//         class_id: classId,
//         status: 'waiting',
//         teacher: classRecord.teacher,
//         classroom: classRecord.classrooms,
//         class_max_students
//       });

//       return res.status(200).json({ message: 'Booking added to waiting list', booking: newBooking });
//     }

//     // Create a new booked booking if there is space in the class
//     const newBooking = await Bookings.create({
//       candidate_id,
//       level,
//       courses,
//       weeks,
//       class_id: classId,
//       status: 'booked',
//       teacher: classRecord.teacher,
//       classroom: classRecord.classrooms,
//       class_max_students
//     });

//     res.status(200).json({ message: 'Booking successful', booking: newBooking });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   CreateBookingData
// };




// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Classrooms = require('../models/classrooms');
// const Bookings = require('../models/bookings');

// const CreateBookingData = async (req, res) => {
//   try {
//     const { level, courses, weeks, candidate_id, course_from_date, course_to_date, preferred_course_start_weekday } = req.body;
//     const classRecord = await Classes.findOne({ level, courses });

//     // Check if class exists
//     if (!classRecord) {
//       return res.status(200).json({ message: 'Class not found' });
//     }

//     const classroomsRecord = await Classrooms.findOne({ title: classRecord.classrooms });

//     // Check if classroom exists
//     if (!classroomsRecord) {
//       return res.status(200).json({ message: 'Classroom not found' });
//     }

//     const { class_max_students } = classroomsRecord;
//     const classId = `${classRecord._id}`;

//     // Check if the candidate is already booked or in waiting for this class
//     let existingBooking = await Bookings.findOne({
//       candidate_id,
//       class_id: classId,
//       $or: [
//         { status: 'booked' },
//         { status: 'waiting' }
//       ]
//     });

//     if (existingBooking) {
//       // Update the existing booking with new data
//       existingBooking.weeks = weeks;
//       existingBooking.course_from_date = course_from_date;
//       existingBooking.course_to_date = course_to_date;
//       existingBooking.preferred_course_start_weekday = preferred_course_start_weekday; // Make sure this line is correctly assigning the value
    
//       await existingBooking.save();
//       return res.status(200).json({ message: 'Booking updated', booking: existingBooking });
//     }
    

//     // Count the number of booked candidates in this class
//     const bookedCandidatesCount = await Bookings.countDocuments({
//       class_id: classId,
//       status: 'booked'
//     });

//     if (bookedCandidatesCount >= class_max_students) {
//       // Create a waiting list booking if the class is full
//       const newBooking = await Bookings.create({
//         candidate_id,
//         level,
//         courses,
//         weeks,
//         course_from_date,
//         course_to_date,
//         preferred_course_start_weekday,
//         class_id: classId,
//         status: 'waiting',
//         teacher: classRecord.teacher,
//         classroom: classRecord.classrooms,
//         class_max_students
//       });

//       return res.status(200).json({ message: 'Booking added to waiting list', booking: newBooking });
//     }

//     // Create a new booked booking if there is space in the class
//     const newBooking = await Bookings.create({
//       candidate_id,
//       level,
//       courses,
//       weeks,
//       course_from_date,
//       course_to_date,
//       preferred_course_start_weekday,
//       class_id: classId,
//       status: 'booked',
//       teacher: classRecord.teacher,
//       classroom: classRecord.classrooms,
//       class_max_students
//     });

//     res.status(200).json({ message: 'Booking successful', booking: newBooking });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   CreateBookingData
// };



// const express = require('express');
// const router = express.Router();
// const Classes = require('../models/classes');
// const Courses = require('../models/courses'); // Assuming you have a Courses model
// const Bookings = require('../models/bookings');

// const CreateBookingData = async (req, res) => {
//   try {
//     const { level, courses, weeks, candidate_id, course_from_date, course_to_date, preferred_course_start_weekday } = req.body;

//     // Find the class record
//     const classRecord = await Classes.findOne({ level, courses });

//     // Check if class exists
//     if (!classRecord) {
//       return res.status(200).json({ message: 'Class not found' });
//     }

//     const classId = classRecord._id.toString();

//     // Find the course record
//     const courseRecord = await Courses.findOne({ title_english: courses });

//     // Check if course exists
//     if (!courseRecord) {
//       return res.status(200).json({ message: 'Course not found' });
//     }

//     const { maximum_students: course_max_students } = courseRecord;

//     // Find the existing booking for the candidate and class
//     let existingBooking = await Bookings.findOne({
//       candidate_id,
//       class_id: classId,
//       status: 'booked'
//     });

//     // Count the number of unique candidates booked in this class
//     const uniqueBookedCandidates = await Bookings.distinct('candidate_id', {
//       class_id: classId,
//       status: 'booked'
//     });

//     // Determine the status based on the comparison
//     let status = 'booked';

//     if (existingBooking) {
//       // If existing booking is 'booked' and current number of booked candidates is within capacity, retain 'booked'
//       if (uniqueBookedCandidates.length <= course_max_students) {
//         status = 'booked';
//       } else {
//         // Otherwise, change status to 'waiting'
//         status = 'waiting';
//       }
//     } else {
//       // If no existing booking, check if capacity allows 'booked' status
//       if (uniqueBookedCandidates.length < course_max_students) {
//         status = 'booked';
//       } else {
//         status = 'waiting';
//       }
//     }

//     // Update or create booking
//     if (existingBooking) {
//       // Update the existing booking with new data
//       existingBooking.weeks = weeks;
//       existingBooking.course_from_date = course_from_date;
//       existingBooking.course_to_date = course_to_date;
//       existingBooking.preferred_course_start_weekday = preferred_course_start_weekday;
//       // If the status remains 'booked', keep it 'booked'; otherwise, change it to 'waiting'
//       existingBooking.status = status === 'booked' ? 'booked' : 'waiting';

//       await existingBooking.save();
//       return res.status(200).json({ message: 'Booking updated', booking: existingBooking });
//     } else {
//       // Create a new booking
//       const newBooking = await Bookings.create({
//         candidate_id,
//         level,
//         courses,
//         weeks,
//         course_from_date,
//         course_to_date,
//         preferred_course_start_weekday,
//         class_id: classId,
//         status: status,
//         teacher: classRecord.teacher,
//         classroom: classRecord.classrooms,
//         course_max_students
//       });

//       return res.status(200).json({ message: 'Booking successful', booking: newBooking });
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   CreateBookingData
// };




const express = require('express');
const router = express.Router();
const Classes = require('../models/classes');
const Courses = require('../models/courses'); // Assuming you have a Courses model
const Bookings = require('../models/bookings');

const CreateBookingData = async (req, res) => {
  try {
    const { level, courses, weeks, candidate_id, course_from_date, course_to_date, preferred_course_start_weekday } = req.body;

    // Find the class record
    const classRecord = await Classes.findOne({ level, courses });

    // Check if class exists
    if (!classRecord) {
      return res.status(200).json({ message: 'Class not found' });
    }

    const classId = classRecord._id.toString();

    // Find the course record
    const courseRecord = await Courses.findOne({ title_english: courses });

    // Check if course exists
    if (!courseRecord) {
      return res.status(200).json({ message: 'Course not found' });
    }

    const { maximum_students: course_max_students } = courseRecord;

    // Find the existing booking for the candidate and class
    let existingBooking = await Bookings.findOne({
      candidate_id,
      class_id: classId
    });

    // Count the number of unique candidates booked in this class
    const uniqueBookedCandidates = await Bookings.distinct('candidate_id', {
      class_id: classId,
      status: 'booked'
    });

    // Determine the status based on the comparison
    let status = 'booked';

    if (!existingBooking) {
      // If no existing booking, check if capacity allows 'booked' status
      if (uniqueBookedCandidates.length >= course_max_students) {
        status = 'waiting';
      }
    } else {
      // If the candidate is already booked and within capacity, retain 'booked' status
      if (existingBooking.status === 'booked' && uniqueBookedCandidates.length <= course_max_students) {
        status = 'booked';
      } else if (uniqueBookedCandidates.length >= course_max_students) {
        status = 'waiting';
      }
    }

    // Update or create booking
    if (existingBooking) {
      // Update the existing booking with new data
      existingBooking.weeks = weeks;
      existingBooking.course_from_date = course_from_date;
      existingBooking.course_to_date = course_to_date;
      existingBooking.preferred_course_start_weekday = preferred_course_start_weekday;
      existingBooking.status = status;

      await existingBooking.save();
      return res.status(200).json({ message: 'Booking updated', booking: existingBooking });
    } else {
      // Create a new booking
      const newBooking = await Bookings.create({
        candidate_id,
        level,
        courses,
        weeks,
        course_from_date,
        course_to_date,
        preferred_course_start_weekday,
        class_id: classId,
        status: status,
        teacher: classRecord.teacher,
        classroom: classRecord.classrooms,
        course_max_students
      });

      return res.status(200).json({ message: 'Booking successful', booking: newBooking });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  CreateBookingData
};

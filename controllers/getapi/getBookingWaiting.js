// const express = require('express');
// const router = express.Router();
// const Bookings = require('../../models/bookings');

// // GET API endpoint to fetch bookings based on class ID
// const GetBookingsByClassId = async (req, res) => {
//   try {
//     const { class_id } = req.body;

//     // Validate class_id
//     if (!class_id) {
//       return res.status(400).json({ message: 'Class ID is required' });
//     }

//     // Find bookings for the specified class ID
//     const bookings = await Bookings.find({ class_id });

//     res.status(200).json({ bookings });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   GetBookingsByClassId
// };



// const express = require('express');
// const router = express.Router();
// const Bookings = require('../../models/bookings');
// const Candidates = require('../../models/candidates'); // Assuming you have a Candidates model

// // GET API endpoint to fetch bookings based on class ID
// const GetBookingsByClassId = async (req, res) => {
//   try {
//     const { class_id } = req.body;

//     // Validate class_id
//     if (!class_id) {
//       return res.status(400).json({ message: 'Class ID is required' });
//     }

//     // Find bookings for the specified class ID
//     const bookings = await Bookings.find({ class_id });

//     // Array to store booking details with candidate information
//     const bookingsWithCandidates = [];

//     // Fetch candidate details for each booking
//     for (const booking of bookings) {
//       const { candidate_id } = booking;

//       // Find candidate details using candidate ID
//       const candidate = await Candidates.findOne({ candidate_id });
// console.log("candidateee" ,candidate);
//       // Include candidate details in booking information
//       const bookingWithCandidate = {
//         booking,
//         candidate,
//       };

//       // Add to the array
//       bookingsWithCandidates.push(bookingWithCandidate);
//     }

//     res.status(200).json({ bookingsWithCandidates });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   GetBookingsByClassId
// };


// const express = require('express');
// const router = express.Router();
// const Bookings = require('../../models/bookings');
// const Candidates = require('../../models/candidates');
// const { ObjectId } = require('mongoose').Types;

// // GET API endpoint to fetch bookings based on class ID
// const GetBookingsByClassId = async (req, res) => {
//   try {
//     const { class_id } = req.body;

//     // Validate class_id
//     if (!class_id) {
//       return res.status(400).json({ message: 'Class ID is required' });
//     }

//     // Check if class_id is a valid ObjectId
//     if (!ObjectId.isValid(class_id)) {
//       return res.status(400).json({ message: 'Invalid Class ID' });
//     }

//     // Find bookings for the specified class ID
//     const bookings = await Bookings.find({ class_id });

//     // Array to store booking details with candidate information
//     const bookingsWithCandidates = [];

//     // Fetch candidate details for each booking
//     for (const booking of bookings) {
//       const { candidate_id } = booking;
//       let candidateData = null; // Default candidate data

//       // Check if candidate_id is a valid ObjectId
//       if (ObjectId.isValid(candidate_id)) {
//         // Find candidate details using candidate ID
//         candidateData = await Candidates.findOne({ _id: candidate_id });
//       }

//       // Include booking details with candidate information
//       const bookingWithCandidate = {
//         booking,
//         candidate: candidateData,
//       };

//       // Add to the array
//       bookingsWithCandidates.push(bookingWithCandidate);
//     }

//     res.status(200).json({ bookingsWithCandidates });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   GetBookingsByClassId
// };




// const express = require('express');
// const router = express.Router();
// const Bookings = require('../../models/bookings');
// const Candidates = require('../../models/candidates');
// const Classes = require('../../models/classes');
// const { ObjectId } = require('mongoose').Types;
// const moment = require('moment');

// // GET API endpoint to fetch bookings based on class ID, weekday, and date
// const GetBookingsByClassId = async (req, res) => {
//   try {
//     const { class_id, weekday, date } = req.body;

//     // Validate class_id
//     if (!class_id) {
//       return res.status(400).json({ message: 'Class ID is required' });
//     }

//     // Validate weekday
//     if (!weekday) {
//       return res.status(400).json({ message: 'Weekday is required' });
//     }

//     // Validate date
//     if (!date) {
//       return res.status(400).json({ message: 'Date is required' });
//     }

//     // Check if class_id is a valid ObjectId
//     if (!ObjectId.isValid(class_id)) {
//       return res.status(400).json({ message: 'Invalid Class ID' });
//     }

//     // Fetch class details to get start date and end date
//     const classDetails = await Classes.findOne({ _id: class_id });
//     if (!classDetails) {
//       return res.status(404).json({ message: 'Class not found' });
//     }

//     const classStartDate = moment(classDetails.course_from_date);
//     const classEndDate = moment(classDetails.course_to_date);

//     console.log(`Class Details for ID ${classDetails._id}:`);
//     console.log(`Class Start Date: ${classStartDate.format('YYYY-MM-DD')}`);
//     console.log(`Class End Date: ${classEndDate.format('YYYY-MM-DD')}`);
//     console.log(`Input Date: ${moment(date).format('YYYY-MM-DD')}`);

//     // Parse input date
//     const inputDate = moment(date);

//     if (!inputDate.isValid()) {
//       return res.status(400).json({ message: 'Invalid input date' });
//     }

//     // Find bookings for the specified class ID
//     const bookings = await Bookings.find({ class_id });

//     // Array to store booking details with candidate information
//     const bookingsWithCandidates = [];

//     // Process each booking individually
//     for (const booking of bookings) {
//       const {
//         candidate_id,
//         course_from_date: bookingFromDate,
//         course_to_date: bookingToDate,
//         preferred_course_start_weekday
//       } = booking;
//       let candidateData = null; // Default candidate data

//       // Check if candidate_id is a valid ObjectId
//       if (ObjectId.isValid(candidate_id)) {
//         // Find candidate details using candidate ID
//         candidateData = await Candidates.findOne({ _id: candidate_id });
//       }

//       console.log(`Booking ID: ${booking._id}`);
//       console.log(`Booking Start Date: ${moment(bookingFromDate).format('YYYY-MM-DD')}`);
//       console.log(`Booking End Date: ${moment(bookingToDate).format('YYYY-MM-DD')}`);
//       console.log(`Preferred Course Start Weekday from Booking: ${preferred_course_start_weekday}`);

//       // Calculate booking start and end dates
//       const bookingStartDate = moment(bookingFromDate);
//       const bookingEndDate = moment(bookingToDate);

//       if (!bookingStartDate.isValid() || !bookingEndDate.isValid()) {
//         console.log(`Invalid booking dates for booking ID: ${booking._id}`);
//         continue; // Skip this booking if booking dates are invalid
//       }

//       // Check if the input date is between the booking start and end dates
//       if (!inputDate.isBetween(bookingStartDate, bookingEndDate, null, '[]')) {
//         console.log(`Input date ${inputDate.format('YYYY-MM-DD')} is not within booking dates ${bookingStartDate.format('YYYY-MM-DD')} to ${bookingEndDate.format('YYYY-MM-DD')}`);
//         continue; // Skip this booking if input date is not within booking start and end dates
//       }

//       // Calculate the weekday of the booking start date
//       const bookingStartWeekday = bookingStartDate.isoWeekday();

//       // Check if the booking's preferred start weekday matches the requested weekday
//       if (preferred_course_start_weekday && preferred_course_start_weekday.toLowerCase() !== weekday.toLowerCase()) {
//         // If not, calculate the next occurrence of the requested weekday
//         let nextPreferredWeekday = inputDate.clone();
//         if (inputDate.isoWeekday() !== moment.weekdays().indexOf(weekday) + 1) {
//           nextPreferredWeekday.isoWeekday(moment.weekdays().indexOf(weekday) + 1);
//           if (inputDate.isoWeekday() > moment.weekdays().indexOf(weekday) + 1) {
//             nextPreferredWeekday.add(1, 'weeks');
//           }
//         }

//         // Check if the next occurrence of the preferred weekday is within the booking range
//         if (nextPreferredWeekday.isBetween(bookingStartDate, bookingEndDate, null, '[]')) {
//           const bookingWithCandidate = {
//             booking,
//             candidate: candidateData,
//           };
//           bookingsWithCandidates.push(bookingWithCandidate);
//         }
//       } else {
//         // If preferred weekday matches, include the booking
//         const bookingWithCandidate = {
//           booking,
//           candidate: candidateData,
//         };
//         bookingsWithCandidates.push(bookingWithCandidate);
//       }
//     }

//     res.status(200).json({ bookingsWithCandidates });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   GetBookingsByClassId
// };


// const express = require('express');
// const router = express.Router();
// const Bookings = require('../../models/bookings');
// const Candidates = require('../../models/candidates');
// const Classes = require('../../models/classes');
// const { ObjectId } = require('mongoose').Types;
// const moment = require('moment');

// // Function to calculate next occurrence of a weekday after a given date
// function getNextWeekdayDate(startDate, weekday) {
//   const start = moment(startDate);
//   const dayOfWeek = moment().isoWeekday(weekday);
//   if (dayOfWeek.isSameOrBefore(start)) {
//     dayOfWeek.add(7, 'days'); // If the preferred weekday has passed, move to the next week
//   }
//   return dayOfWeek;
// }

// // GET API endpoint to fetch bookings based on class ID, weekday, and date
// const GetBookingsByClassId = async (req, res) => {
//   try {
//     const { class_id, weekday, date } = req.body;

//     // Validate class_id
//     if (!class_id) {
//       return res.status(400).json({ message: 'Class ID is required' });
//     }

//     // Validate weekday
//     if (!weekday) {
//       return res.status(400).json({ message: 'Weekday is required' });
//     }

//     // Validate date
//     if (!date) {
//       return res.status(400).json({ message: 'Date is required' });
//     }

//     // Check if class_id is a valid ObjectId
//     if (!ObjectId.isValid(class_id)) {
//       return res.status(400).json({ message: 'Invalid Class ID' });
//     }

//     // Fetch class details to get start date and end date
//     const classDetails = await Classes.findOne({ _id: class_id });
//     if (!classDetails) {
//       return res.status(404).json({ message: 'Class not found' });
//     }

//     // Find bookings for the specified class ID
//     const bookings = await Bookings.find({ class_id });

//     // Array to store booking details with candidate information
//     const bookingsWithCandidates = [];

//     // Process each booking individually
//     for (const booking of bookings) {
//       const {
//         candidate_id,
//         course_from_date: bookingFromDate,
//         course_to_date: bookingToDate,
//         preferred_course_start_weekday
//       } = booking;
//       let candidateData = null; // Default candidate data

//       // Check if candidate_id is a valid ObjectId
//       if (ObjectId.isValid(candidate_id)) {
//         // Find candidate details using candidate ID
//         candidateData = await Candidates.findOne({ _id: candidate_id });
//       }

//       console.log(`Booking ID: ${booking._id}`);
//       console.log(`Booking Start Date: ${moment(bookingFromDate).format('YYYY-MM-DD')}`);
//       console.log(`Booking End Date: ${moment(bookingToDate).format('YYYY-MM-DD')}`);
//       console.log(`Preferred Course Start Weekday from Booking: ${preferred_course_start_weekday}`);

//       // Check if the booking's preferred start weekday matches the requested weekday
//       if (preferred_course_start_weekday && preferred_course_start_weekday.toLowerCase() === weekday.toLowerCase()) {
//         // Parse input date
//         const inputDate = moment(date);
        
//         // Check if inputDate is valid
//         if (!inputDate.isValid()) {
//           console.log(`Invalid input date: ${date}`);
//           continue; // Skip this booking if input date is invalid
//         }

//         // Calculate booking start and end dates
//         const bookingStartDate = moment(bookingFromDate);
//         const bookingEndDate = moment(bookingToDate);

//         if (!bookingStartDate.isValid() || !bookingEndDate.isValid()) {
//           console.log(`Invalid booking dates for booking ID: ${booking._id}`);
//           continue; // Skip this booking if booking dates are invalid
//         }

//         // Check if the input date is within the booking start and end dates
//         if (inputDate.isBetween(bookingStartDate, bookingEndDate, null, '[]')) {
//           const bookingWithCandidate = {
//             booking,
//             candidate: candidateData,
//           };
//           bookingsWithCandidates.push(bookingWithCandidate);
//         }
//       }
//     }

//     res.status(200).json({ bookingsWithCandidates });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   GetBookingsByClassId
// };


// const express = require('express');
// const router = express.Router();
// const Bookings = require('../../models/bookings');
// const Candidates = require('../../models/candidates');
// const Classes = require('../../models/classes');
// const { ObjectId } = require('mongoose').Types;
// const moment = require('moment');

// // Function to calculate next occurrence of a weekday after a given date
// function getNextWeekdayDate(startDate, weekday) {
//   const start = moment(startDate);
//   const dayOfWeek = moment().isoWeekday(weekday);
//   if (dayOfWeek.isSameOrBefore(start)) {
//     dayOfWeek.add(7, 'days'); // If the preferred weekday has passed, move to the next week
//   }
//   return dayOfWeek;
// }

// // GET API endpoint to fetch bookings based on class ID, weekday, and date
// const GetBookingsByClassId = async (req, res) => {
//   try {
//     const { class_id, weekday, date } = req.body;

//     // Validate class_id
//     if (!class_id) {
//       return res.status(400).json({ message: 'Class ID is required' });
//     }

//     // Validate weekday
//     if (!weekday) {
//       return res.status(400).json({ message: 'Weekday is required' });
//     }

//     // Validate date
//     if (!date) {
//       return res.status(400).json({ message: 'Date is required' });
//     }

//     // Check if class_id is a valid ObjectId
//     if (!ObjectId.isValid(class_id)) {
//       return res.status(400).json({ message: 'Invalid Class ID' });
//     }

//     // Fetch class details to get start date and end date
//     const classDetails = await Classes.findOne({ _id: class_id });
//     if (!classDetails) {
//       return res.status(404).json({ message: 'Class not found' });
//     }

//     // Find bookings for the specified class ID
//     const bookings = await Bookings.find({ class_id });

//     // Array to store booking details with candidate information
//     const bookingsWithCandidates = [];

//     // Process each booking individually
//     for (const booking of bookings) {
//       const {
//         candidate_id,
//         course_from_date: bookingFromDate,
//         course_to_date: bookingToDate,
//         preferred_course_start_weekday
//       } = booking;

//       // Find candidate details using candidate ID
//       const candidateData = await Candidates.findOne({ _id: candidate_id });

//       if (!candidateData) {
//         continue; // Skip if candidate data not found
//       }

//       // Calculate input date
//       const inputDate = moment(date);

//       // Calculate booking start and end dates
//       const bookingStartDate = moment(bookingFromDate);
//       const bookingEndDate = moment(bookingToDate);

//       if (!bookingStartDate.isValid() || !bookingEndDate.isValid()) {
//         console.log(`Invalid booking dates for booking ID: ${booking._id}`);
//         continue; // Skip this booking if booking dates are invalid
//       }

//       // Check if the input date is between the booking start and end dates
//       if (!inputDate.isBetween(bookingStartDate, bookingEndDate, null, '[]')) {
//         console.log(`Input date ${inputDate.format('YYYY-MM-DD')} is not within booking dates ${bookingStartDate.format('YYYY-MM-DD')} to ${bookingEndDate.format('YYYY-MM-DD')}`);
//         continue; // Skip this booking if input date is not within booking start and end dates
//       }

//       // Check if the booking's preferred start weekday matches the requested weekday
//       if (preferred_course_start_weekday && preferred_course_start_weekday.toLowerCase() === weekday.toLowerCase()) {
//         // Calculate the next occurrence of the preferred weekday after the booking's start date
//         const nextPreferredDate = getNextWeekdayDate(bookingStartDate, preferred_course_start_weekday);

//         // Check if the next occurrence of the preferred weekday is within the booking range
//         if (nextPreferredDate.isBetween(bookingStartDate, bookingEndDate, null, '[]')) {
//           const bookingWithCandidate = {
//             booking,
//             candidate: candidateData,
//           };
//           bookingsWithCandidates.push(bookingWithCandidate);
//         }
//       } else {
//         // Check if the input date is within the booking range
//         if (inputDate.isBetween(bookingStartDate, bookingEndDate, null, '[]')) {
//           const bookingWithCandidate = {
//             booking,
//             candidate: candidateData,
//           };
//           bookingsWithCandidates.push(bookingWithCandidate);
//         }
//       }
//     }

//     res.status(200).json({ bookingsWithCandidates });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   GetBookingsByClassId
// };



// last updated code
// const express = require('express');
// const router = express.Router();
// const Bookings = require('../../models/bookings');
// const Candidates = require('../../models/candidates');
// const Classes = require('../../models/classes');
// const { ObjectId } = require('mongoose').Types;
// const moment = require('moment');

// // Function to get the next occurrence of a preferred weekday
// function getNextPreferredWeekday(startDate, preferredWeekday) {
//   const start = moment(startDate);
//   let preferredDate = start.clone().isoWeekday(preferredWeekday);

//   if (preferredDate.isBefore(start)) {
//     preferredDate.add(1, 'week');
//   }

//   return preferredDate;
// }

// // GET API endpoint to fetch bookings based on class ID, weekday, and date
// const GetBookingsByClassId = async (req, res) => {
//   try {
//     const { class_id, weekday, date } = req.body;

//     // Validate class_id
//     if (!class_id) {
//       return res.status(400).json({ message: 'Class ID is required' });
//     }

//     // Validate weekday
//     if (!weekday) {
//       return res.status(400).json({ message: 'Weekday is required' });
//     }

//     // Validate date
//     if (!date) {
//       return res.status(400).json({ message: 'Date is required' });
//     }

//     // Check if class_id is a valid ObjectId
//     if (!ObjectId.isValid(class_id)) {
//       return res.status(400).json({ message: 'Invalid Class ID' });
//     }

//     // Calculate input date
//     const inputDate = moment(date);
//     const inputWeekday = moment(date).format('dddd');

//     // Find bookings for the specified class ID
//     const bookings = await Bookings.find({ class_id });

//     // Array to store booking details with candidate information
//     const bookingsWithCandidates = [];

//     // Process each booking individually
//     for (const booking of bookings) {
//       const {
//         candidate_id,
//         course_from_date: bookingFromDate,
//         course_to_date: bookingToDate,
//         preferred_course_start_weekday
//       } = booking;

//       // Find candidate details using candidate ID
//       const candidateData = await Candidates.findOne({ _id: candidate_id });

//       if (!candidateData) {
//         continue; // Skip if candidate data not found
//       }

//       // Calculate booking start and end dates
//       let bookingStartDate = moment(bookingFromDate);
//       const bookingEndDate = moment(bookingToDate);

//       if (!bookingStartDate.isValid() || !bookingEndDate.isValid()) {
//         console.log(`Invalid booking dates for booking ID: ${booking._id}`);
//         continue; // Skip this booking if booking dates are invalid
//       }

//       // Adjust the start date based on the preferred course start weekday
//       if (preferred_course_start_weekday) {
//         const preferredWeekday = moment().isoWeekday(preferred_course_start_weekday).format('dddd');
//         const bookingWeekday = bookingStartDate.format('dddd');

//         if (bookingWeekday !== preferredWeekday) {
//           bookingStartDate = getNextPreferredWeekday(bookingStartDate, preferred_course_start_weekday);
//         }
//       }

//       // Check if the input date is between the adjusted booking start and end dates
//       if (inputDate.isBetween(bookingStartDate, bookingEndDate, null, '[]')) {
//         const bookingWithCandidate = {
//           booking,
//           candidate: candidateData,
//         };
//         bookingsWithCandidates.push(bookingWithCandidate);
//       }
//     }

//     res.status(200).json({ bookingsWithCandidates });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   GetBookingsByClassId
// };


// const express = require('express');
// const router = express.Router();
// const Bookings = require('../../models/bookings');
// const Candidates = require('../../models/candidates');
// const Classes = require('../../models/classes');
// const { ObjectId } = require('mongoose').Types;
// const moment = require('moment');

// // Function to get the next occurrence of a preferred weekday
// function getNextPreferredWeekday(startDate, preferredWeekday) {
//   const start = moment(startDate);
//   let preferredDate = start.clone().isoWeekday(preferredWeekday);

//   if (preferredDate.isBefore(start)) {
//     preferredDate.add(1, 'week');
//   }

//   return preferredDate;
// }

// // GET API endpoint to fetch bookings based on class ID, weekday, and date
// const GetBookingsByClassId = async (req, res) => {
//   try {
//     const { class_id, weekday, date } = req.body;

//     // Validate class_id
//     if (!class_id) {
//       return res.status(400).json({ message: 'Class ID is required' });
//     }

//     // Validate weekday
//     if (!weekday) {
//       return res.status(400).json({ message: 'Weekday is required' });
//     }

//     // Validate date
//     if (!date) {
//       return res.status(400).json({ message: 'Date is required' });
//     }

//     // Check if class_id is a valid ObjectId
//     if (!ObjectId.isValid(class_id)) {
//       return res.status(400).json({ message: 'Invalid Class ID' });
//     }

//     // Calculate input date
//     const inputDate = moment(date);
//     const inputWeekday = moment(date).format('dddd');

//     // Find bookings for the specified class ID
//     const bookings = await Bookings.find({ class_id });

//     // Array to store booking details with candidate information
//     const bookingsWithCandidates = [];

//     // Process each booking individually
//     for (const booking of bookings) {
//       const {
//         candidate_id,
//         course_from_date: bookingFromDate,
//         course_to_date: bookingToDate,
//         preferred_course_start_weekday
//       } = booking;

//       // Find candidate details using candidate ID
//       const candidateData = await Candidates.findOne({ _id: candidate_id });

//       if (!candidateData) {
//         continue; // Skip if candidate data not found
//       }

//       // Calculate booking start and end dates
//       let bookingStartDate = moment(bookingFromDate);
//       const bookingEndDate = moment(bookingToDate);

//       if (!bookingStartDate.isValid() || !bookingEndDate.isValid()) {
//         console.log(`Invalid booking dates for booking ID: ${booking._id}`);
//         continue; // Skip this booking if booking dates are invalid
//       }

//       // Adjust the start date based on the preferred course start weekday
//       if (preferred_course_start_weekday) {
//         const preferredWeekday = moment().isoWeekday(preferred_course_start_weekday).format('dddd');
//         const bookingWeekday = bookingStartDate.format('dddd');

//         if (bookingWeekday !== preferredWeekday) {
//           bookingStartDate = getNextPreferredWeekday(bookingStartDate, preferred_course_start_weekday);
//         }
//       }

//       // Check if the input date is between the adjusted booking start and end dates
//       if (inputDate.isBetween(bookingStartDate, bookingEndDate, null, '[]')) {
//         const bookingWithCandidate = {
//           booking,
//           candidate: candidateData,
//         };
//         bookingsWithCandidates.push(bookingWithCandidate);
//       }
//     }

//     res.status(200).json({ bookingsWithCandidates });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   GetBookingsByClassId
// };


const express = require('express');
const router = express.Router();
const Bookings = require('../../models/bookings');
const Candidates = require('../../models/candidates');
const Classes = require('../../models/classes');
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

// GET API endpoint to fetch bookings based on class ID, weekday, and date
const GetBookingsByClassId = async (req, res) => {
  try {
    const { class_id, weekday, date } = req.body;

    // Validate class_id
    if (!class_id) {
      return res.status(400).json({ message: 'Class ID is required' });
    }

    // Validate weekday
    if (!weekday) {
      return res.status(400).json({ message: 'Weekday is required' });
    }

    // Validate date
    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }

    // Check if class_id is a valid ObjectId
    if (!ObjectId.isValid(class_id)) {
      return res.status(400).json({ message: 'Invalid Class ID' });
    }

    // Calculate input date
    const inputDate = moment(date);
    const inputWeekday = moment(date).format('dddd');

    // Find bookings for the specified class ID
    const bookings = await Bookings.find({ class_id });

    // Array to store booking details with candidate information
    const bookingsWithCandidates = [];

    // Process each booking individually
    for (const booking of bookings) {
      const {
        candidate_id,
        course_from_date: bookingFromDate,
        course_to_date: bookingToDate,
        preferred_course_start_weekday
      } = booking;

      // Find candidate details using candidate ID
      const candidateData = await Candidates.findOne({ _id: candidate_id });

      if (!candidateData) {
        continue; // Skip if candidate data not found
      }

      // Calculate booking start and end dates
      let bookingStartDate = moment(bookingFromDate);
      const bookingEndDate = moment(bookingToDate);

      if (!bookingStartDate.isValid() || !bookingEndDate.isValid()) {
        console.log(`Invalid booking dates for booking ID: ${booking._id}`);
        continue; // Skip this booking if booking dates are invalid
      }

      // Adjust the start date based on the preferred course start weekday
      if (preferred_course_start_weekday) {
        const preferredWeekday = moment().isoWeekday(preferred_course_start_weekday).format('dddd');
        const bookingWeekday = bookingStartDate.format('dddd');

        if (bookingWeekday !== preferredWeekday) {
          bookingStartDate = getNextPreferredWeekday(bookingStartDate, preferred_course_start_weekday);
        }
      }

      // Check if the input date is between the adjusted booking start and end dates
      if (inputDate.isBetween(bookingStartDate, bookingEndDate, null, '[]')) {
        const bookingWithCandidate = {
          booking,
          candidate: candidateData,
        };
        bookingsWithCandidates.push(bookingWithCandidate);
      }
    }

    res.status(200).json({ bookingsWithCandidates });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  GetBookingsByClassId
};

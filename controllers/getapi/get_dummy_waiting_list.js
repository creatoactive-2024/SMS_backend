// const Booking = require('../../models/bookings'); // Replace with your Booking model import


// const getWaitingBookings = async (req, res) => {
//   const { classid } = req.body; // Assuming classid is sent in the request body

//   try {
//     // Find all bookings where class_id matches and status is 'waiting'
//     const waitingBookings = await Booking.find({ class_id: classid, status: 'waiting' });

//     // Calculate the count of waiting bookings
//     const waitingCount = waitingBookings.length;

//     // Prepare the response object
//     const response = {
//       count: waitingCount,
//       bookings: waitingBookings
//     };

//     // Send the response
//     res.json(response);
//   } catch (err) {
//     // Handle errors
//     console.error('Error fetching waiting bookings:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// module.exports = {
//   getWaitingBookings
// };


const Booking = require('../../models/bookings'); // Replace with your Booking model import
const Candidate = require('../../models/candidates'); // Replace with your Candidate model import

const getWaitingBookings = async (req, res) => {
  const { classid } = req.body; // Assuming classid is sent in the request body

  try {
    // Find all bookings where class_id matches and status is 'waiting'
    const waitingBookings = await Booking.find({ class_id: classid, status: 'waiting' });

    // Prepare an array to store promises for fetching candidate details
    const candidatePromises = waitingBookings.map(async (booking) => {
      // Find candidate details for each booking
      const candidate = await Candidate.findById(booking.candidate_id);
      return {
        ...booking.toJSON(), // Convert Mongoose document to JSON
        candidate: candidate // Add candidate details to booking object
      };
    });

    // Execute all promises to fetch candidate details
    const bookingsWithCandidates = await Promise.all(candidatePromises);

    // Calculate the count of waiting bookings
    const waitingCount = bookingsWithCandidates.length;

    // Prepare the response object
    const response = {
      count: waitingCount,
      bookings: bookingsWithCandidates
    };

    // Send the response
    res.json(response);
  } catch (err) {
    // Handle errors
    console.error('Error fetching waiting bookings:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getWaitingBookings
};

// const mongoose = require('mongoose');

// // Controller to get all data for a candidate
// const getAllCandidateData = async (req, res) => {
//   try {
//     // Check if the model for the "candidates" collection already exists
//     const existingModels = mongoose.modelNames();
//     let Candidate, Address, Medical, Booking; // Add more models as needed

//     if (existingModels.includes('Candidate')) {
//       Candidate = mongoose.model('Candidate');
//     } else {
//       // Adjust the schema based on your actual data structure
//       const candidateSchema = new mongoose.Schema({});
//       Candidate = mongoose.model('Candidate', candidateSchema);
//     }

//     if (existingModels.includes('Address')) {
//       Address = mongoose.model('Address');
//     } else {
//       // Adjust the schema based on your actual data structure
//       const addressSchema = new mongoose.Schema({});
//       Address = mongoose.model('Address', addressSchema);
//     }

//     if (existingModels.includes('Medical')) {
//       Medical = mongoose.model('Medical');
//     } else {
//       // Adjust the schema based on your actual data structure
//       const medicalSchema = new mongoose.Schema({});
//       Medical = mongoose.model('Medical', medicalSchema);
//     }

//     if (existingModels.includes('Booking')) {
//       Booking = mongoose.model('Booking');
//     } else {
//       // Adjust the schema based on your actual data structure
//       const bookingSchema = new mongoose.Schema({});
//       Booking = mongoose.model('Booking', bookingSchema);
//     }

//     // Fetch all data from the Mongoose Model for "candidates"
//     const allCandidates = await Candidate.find();

//     if (allCandidates.length === 0) {
//       return res.status(404).json({ error: 'No candidates found' });
//     }

//     // Use candidate IDs to get data from other collections
//     const candidateIds = allCandidates.map(candidate => candidate._id);

//     // Fetch data from other collections
//     const addressData = await Address.find({ candidate_id: { $in: candidateIds } });
//     const medicalData = await Medical.find({ candidate_id: { $in: candidateIds } });
//     const bookingData = await Booking.find({ candidate_id: { $in: candidateIds } });
//     // Add more collections as needed

//     // Combine the data and send as a response
//     const combinedData = allCandidates.map(candidate => {
//       const candidateAddress = addressData.find(address => address.candidate_id.equals(candidate._id));
//       const candidateMedical = medicalData.find(medical => medical.candidate_id.equals(candidate._id));
//       const candidateBooking = bookingData.find(booking => booking.candidate_id.equals(candidate._id));
//       // Combine other data as needed

//       return {
//         candidate,
//         address: candidateAddress || null,
//         medical: candidateMedical || null,
//         booking: candidateBooking || null,
//         // Combine other data as needed
//       };
//     });

//     res.json(combinedData);
//   } catch (error) {
//     console.error('Error fetching data:', error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// module.exports = {
//   getAllCandidateData,
// };






// const mongoose = require('mongoose');
// const Candidate = require('../../models/candidate'); // Adjust the path based on your project structure
// const CandidateAddress = require('../../models/candidate_address');
// const CandidateMedical = require('../../models/candidate_medical');
// const CandidateBooking = require('../../models/candidate_booking');

// const getAllCandidateData = async (req, res) => {
//   try {
//     // Fetch all candidates
//     const allCandidates = await Candidate.find();

//     if (allCandidates.length === 0) {
//       return res.status(404).json({ error: 'No candidates found' });
//     }

//     // Use candidate IDs to get data from other collections
//     const candidateIds = allCandidates.map(candidate => candidate._id.toString()); // Convert to string

//     // Fetch data from other collections
//     const addressData = await CandidateAddress.find({ candidateId: { $in: candidateIds } });
//     const medicalData = await CandidateMedical.find({ candidateId: { $in: candidateIds } });
//     const bookingData = await CandidateBooking.find({ candidateId: { $in: candidateIds } });
//     console.log('Candidate IDs:', candidateIds);
//     console.log('Address Data:', addressData);
//     console.log('Medical Data:', medicalData);
//     console.log('Booking Data:', bookingData);
    
//     // Combine the data and send as a response
//     const combinedData = allCandidates.map(candidate => {
//       const candidateAddress = addressData.find(address => address.candidateId === candidate._id.toString());
//       const candidateMedical = medicalData.find(medical => medical.candidateId === candidate._id.toString());
//       const candidateBooking = bookingData.find(booking => booking.candidateId === candidate._id.toString());
//       // Combine other data as needed

//       return {
//         candidate,
//         address: candidateAddress || null,
//         medical: candidateMedical || null,
//         booking: candidateBooking || null,
//         // Combine other data as needed
//       };
//     });

//     res.json(combinedData);
//   } catch (error) {
//     console.error('Error fetching data:', error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// module.exports = {
//   getAllCandidateData,
// };











//using this getting all list of booking data

const mongoose = require('mongoose');
const Candidate = require('../../models/candidates'); // Adjust the path based on your project structure
const CandidateAddress = require('../../models/candidateaddresses');
const CandidateMedical = require('../../models/candidatemedicals');
const CandidateBooking = require('../../models/candidatebookings');
const CandidateCourses = require('../../models/candidatecourses');


const getAllCandidateData = async (req, res) => {
  try {
    // Fetch all candidates
    const allCandidates = await Candidate.find();

    if (allCandidates.length === 0) {
      return res.status(404).json({ error: 'No candidates found' });
    }

    // Use candidate IDs to get data from other collections
    const candidateIds = allCandidates.map(candidate => candidate._id);

    // Fetch data from other collections
    const addressData = await CandidateAddress.find({ candidate_id: { $in: candidateIds } });
    const medicalData = await CandidateMedical.find({ candidate_id: { $in: candidateIds } });
    const bookingData = await CandidateBooking.find({ candidate_id: { $in: candidateIds } });
    // const coursesData = await CandidateCourses.find({ candidate_id: { $in: candidateIds } });
    const coursesData = await CandidateCourses.find({ candidate_id: { $in: candidateIds } });
if (!coursesData) {
  console.error('No courses data found for candidates:', candidateIds);
}

    console.log('Courses Data:', coursesData);

    // Combine the data and send as a response
    // Combine the data and send as a response
const combinedData = allCandidates.map(candidate => {
  const candidateAddress = addressData.find(address => String(address.candidate_id) === String(candidate._id));
  const candidateMedical = medicalData.find(medical => String(medical.candidate_id) === String(candidate._id));
  const candidateBooking = bookingData.find(booking => String(booking.candidate_id) === String(candidate._id));
  const candidateCourses = coursesData.find(courses => String(courses.candidate_id) === String(candidate._id));

  return {
    candidate,
    address: candidateAddress || null,
    medical: candidateMedical || null,
    booking: candidateBooking || null,
    courses: candidateCourses || null,

    // Combine other data as needed
  };
});

    res.json(combinedData);
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = {
  getAllCandidateData,
};




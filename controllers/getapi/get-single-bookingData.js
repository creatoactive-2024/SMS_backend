// const mongoose = require('mongoose');
// const Candidate = require('../../models/candidates');
// const CandidateAddress = require('../../models/candidateaddresses');
// const CandidateMedical = require('../../models/candidatemedicals');
// const CandidateBooking = require('../../models/candidatebookings');
// const CandidateCourses = require('../../models/candidatecourses');

// const getCandidateDataById = async (id) => {
//   const candidate = await Candidate.findById(id);
//   if (!candidate) {
//     return null; // Candidate not found
//   }

//   const addressData = await CandidateAddress.findOne({ candidate_id: id });
//   const medicalData = await CandidateMedical.findOne({ candidate_id: id });
//   const bookingData = await CandidateBooking.findOne({ candidate_id: id });
//   const coursesData = await CandidateCourses.find({ candidate_id: id });

//   return {
//     candidate,
//     address: addressData || null,
//     medical: medicalData || null,
//     booking: bookingData || null,
//     courses: coursesData || null,
//     // Combine other data as needed
//   };
// };

// const getOneCandidateData = async (req, res) => {
//   try {
//     const { candidate_id } = req.body;

//     if (!candidate_id) {
//       return res.status(400).json({ error: 'Missing candidate_id in the request body' });
//     }

//     // Fetch data for a specific candidate based on ID
//     const candidateData = await getCandidateDataById(candidate_id);

//     if (!candidateData) {
//       return res.status(404).json({ error: 'Candidate not found' });
//     }

//     res.json(candidateData);
//   } catch (error) {
//     console.error('Error fetching data:', error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// module.exports = {
//     getOneCandidateData,
// };


const mongoose = require('mongoose');
const Candidate = require('../../models/candidates');
const CandidateAddress = require('../../models/candidateaddresses');
const CandidateMedical = require('../../models/candidatemedicals');
const CandidateBooking = require('../../models/candidatebookings');
const CandidateCourses = require('../../models/candidatecourses');
const FurtherContacts = require('../../models/furthercontacts'); // Import the FurtherContacts model

const getCandidateDataById = async (id) => {
  const candidate = await Candidate.findById(id);
  if (!candidate) {
    return null; // Candidate not found
  }

  const addressData = await CandidateAddress.findOne({ candidate_id: id });
  const medicalData = await CandidateMedical.findOne({ candidate_id: id });
  const bookingData = await CandidateBooking.findOne({ candidate_id: id });
  const coursesData = await CandidateCourses.find({ candidate_id: id });
  const furtherContactsData = await FurtherContacts.find({ candidate_id: id });

  return {
    candidate,
    address: addressData || null,
    medical: medicalData || null,
    booking: bookingData || null,
    courses: coursesData || [],
    furtherContacts: furtherContactsData || [],
  };
};

const getOneCandidateData = async (req, res) => {
  try {
    const { candidate_id } = req.body;

    if (!candidate_id) {
      return res.status(400).json({ error: 'Missing candidate_id in the request body' });
    }

    // Fetch data for a specific candidate based on ID
    const candidateData = await getCandidateDataById(candidate_id);

    if (!candidateData) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    res.json(candidateData);
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = {
  getOneCandidateData,
};

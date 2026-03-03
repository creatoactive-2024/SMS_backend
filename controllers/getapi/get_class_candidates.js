// Assuming you have already imported required modules and set up your Express app

const CandidateCourse = require('../../models/candidatecourses');
const Candidate = require('../../models/candidates');

// Controller function to handle the API request
const getCandidateCourses = async (req, res) => {
    try {
      const { level, category, course } = req.body;
  
      // Find candidate courses matching the provided criteria
      const candidateCourses = await CandidateCourse.find({
        level,
        category,
        course
      });
  
      if (!candidateCourses || candidateCourses.length === 0) {
        return res.status(404).json({ message: 'No matching courses found.' });
      }
  
      // Extract candidate IDs
      const candidateIds = candidateCourses.map(course => course.candidate_id);
  
      // Find candidate basic details using the extracted candidate IDs
      const candidates = await Candidate.find({ _id: { $in: candidateIds } });
  
      if (!candidates || candidates.length === 0) {
        return res.status(404).json({ message: 'No candidates found for the matching courses.' });
      }
  
      // Prepare response with candidate details and all candidate course data
      const result = candidateCourses.map(course => {
        const candidate = candidates.find(candidate => candidate._id.equals(course.candidate_id));
        return {
          candidate_id: course.candidate_id,
          candidate_details: candidate,
          course_data: course // Including all data from the CandidateCourse collection
        };
      });
  
      res.status(200).json(result);
    } catch (error) {
      console.error('Error fetching candidate courses:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  };
  
// Export the controller function
module.exports = {
  getCandidateCourses
};

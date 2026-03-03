const Class = require('../models/classes'); // Assuming your model is named 'Class'

// Controller function to validate class schedule
const validateSchedule = async (req, res) => {
  try {
    const { _id, start_date, from, end, weekdays, classrooms } = req.body;

    // Check if there are any existing classes with overlapping schedules
    const existingClasses = await Class.find({
      _id: { $ne: _id }, // Exclude the current class if editing
      start_date,
      $or: [
        { $and: [{ from: { $lte: from } }, { end: { $gte: from } }] }, // Check if start time overlaps
        { $and: [{ from: { $lte: end } }, { end: { $gte: end } }] }, // Check if end time overlaps
        { weekdays: { $in: weekdays } }, // Check if any weekday overlaps
        { classrooms: { $in: classrooms } }, // Check if the same classroom is booked
      ],
    });

    if (existingClasses.length > 0) {
      return res.status(400).json({ error: true, message: 'Class schedule overlaps with existing schedules.' });
    }

    // If no overlapping schedules found, return success response
    return res.status(200).json({ error: false, message: 'Class schedule is valid.' });
  } catch (error) {
    console.error('Validation API error:', error);
    return res.status(500).json({ error: true, message: 'Internal server error.' });
  }
};

module.exports = { validateSchedule };

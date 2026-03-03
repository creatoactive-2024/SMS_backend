const BookingHubspot = require("../../models/bookinghubspotdata");

/**
 * Get students who are Active and not yet classed
 */
exports.getUnclassedActiveStudents = async (req, res) => {
  try {
    const students = await BookingHubspot.find({
      student_status: "Active",
      $or: [
        { classed: false },
        { classed: null },
        { classed: { $exists: false } }
      ]
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    console.error("Error fetching unclassed active students:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch students"
    });
  }
};

const Instance = require("../../models/classinstance");
const BookingHubspotData = require("../../models/bookinghubspotdata");
const mongoose = require("mongoose");

exports.getStudentsByClassInstance = async (req, res) => {
  try {
    const { classInstanceId } = req.body;

    if (!classInstanceId) {
      return res.status(400).json({
        success: false,
        message: "classInstanceId is required"
      });
    }

    // Find that specific class instance
    const instance = await Instance.findById(classInstanceId).lean();

    if (!instance) {
      return res.status(404).json({
        success: false,
        message: "Class instance not found"
      });
    }

    // Extract studentIds from instance
    const studentIds = instance.students.map(s => String(s.studentId));

    if (!studentIds.length) {
      return res.json({
        success: true,
        totalStudents: 0,
        message: "No students assigned to this class instance",
        students: []
      });
    }

    // Fetch details from bookinghubspotdatas
    const studentDetails = await BookingHubspotData.find({
      _id: { $in: studentIds }
    }).lean();

    return res.json({
      success: true,
      totalStudents: studentDetails.length,
      students: studentDetails
    });

  } catch (err) {
    console.error("INSTANCE STUDENT ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message
    });
  }
};

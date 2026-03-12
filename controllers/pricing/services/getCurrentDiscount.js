const Discount = require("../../../models/discount");
const mongoose = require("mongoose");


const getActiveDiscountsByCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "courseId is required"
      });
    }

    const today = new Date();
    today.setHours(0,0,0,0);

    const courseObjectId = new mongoose.Types.ObjectId(courseId);

    const discounts = await Discount.find({
      isActive: true,
      courseIds: courseObjectId,
      validFrom: { $lte: today },
      validTo: { $gte: today }
    });

    res.status(200).json({
      success: true,
      count: discounts.length,
      data: discounts
    });

  } catch (error) {
    console.error("Error fetching discounts:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = { getActiveDiscountsByCourse };


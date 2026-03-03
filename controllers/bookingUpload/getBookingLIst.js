// const BookingData = require("../../models/bookinghubspotdata");
// const moment = require("moment");

// exports.getBookingsByDateRange = async (req, res) => {
//   try {
//     const { startDate, endDate } = req.body;

//     if (!startDate || !endDate) {
//       return res.status(400).json({
//         success: false,
//         message: "Start date & end date are required",
//       });
//     }

//     const start = new Date(startDate);
//     const end = new Date(endDate);
//     end.setHours(23, 59, 59, 999);

//     const bookings = await BookingData.find({
//       course_from_date: { $lte: end },
//       course_to_date: { $gte: start }
//     }).sort({ course_from_date: 1 });

//     return res.status(200).json({
//       success: true,
//       message: "Bookings fetched successfully",
//       total: bookings.length,
//       data: bookings,
//     });

//   } catch (error) {
//     console.error("Error fetching bookings", error);
//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//       error,
//     });
//   }
// };




const BookingData = require("../../models/bookinghubspotdata");
const moment = require("moment");

exports.getBookingsByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Start date & end date are required",
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    const bookings = await BookingData.find({
      $or: [
        // 1) Normal bookings (existing logic)
        {
          course_from_date: { $lte: end },
          course_to_date: { $gte: start }
        },

        // 2) Trial students inside same date range
        {
          student_status: "Trial Scheduled – a trial lesson is scheduled.",
          trial_from_date: { $lte: end },
          trial_to_date: { $gte: start }
        }
      ]
    }).sort({ course_from_date: 1 });

    return res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",
      total: bookings.length,
      data: bookings,
    });

  } catch (error) {
    console.error("Error fetching bookings", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error,
    });
  }
};

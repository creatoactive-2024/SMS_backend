// const Week = require("../../models/weekcourse");
// const moment = require("moment");

// exports.generateWeeks = async (req, res) => {
//   try {
//     const { totalWeeks, startDate } = req.body;

//     if (!totalWeeks || !startDate) {
//       return res.status(400).json({ message: "totalWeeks and startDate required" });
//     }

//     // Force local timezone and do NOT convert to UTC
//     let start = moment(startDate, "YYYY-MM-DD").startOf("day");

//     // Validate Monday
//     if (start.isoWeekday() !== 1) {
//       return res.status(400).json({ message: "Start date must be Monday" });
//     }

//     const weekArray = [];

//     for (let i = 0; i < totalWeeks; i++) {
//       const weekStart = start.clone().add(i, "weeks");
//       const weekEnd = weekStart.clone().endOf("isoWeek");

//       weekArray.push({
//         weekNumber: i + 1,
//         startDate: weekStart.toDate(),
//         endDate: weekEnd.toDate(),
//         timestamp: weekStart.unix(),
//       });
//     }

//     await Week.deleteMany({});

//     const created = await Week.insertMany(weekArray);

//     res.json({
//       message: "Weeks generated successfully",
//       total: created.length,
//       weeks: created,
//     });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


const Week = require("../../models/weekcourse");
const moment = require("moment");

exports.generateWeeks = async (req, res) => {
  try {
    const { totalWeeks, startDate } = req.body;

    if (!totalWeeks || !startDate) {
      return res.status(400).json({
        message: "totalWeeks and startDate required",
      });
    }

    const inputDate = moment(startDate, "YYYY-MM-DD").startOf("day");

    if (!inputDate.isValid()) {
      return res.status(400).json({
        message: "Invalid startDate format. Expected YYYY-MM-DD",
      });
    }

    // 🔹 Academic year is the year user is generating for
    const academicYear = inputDate.year();

    // 🔹 Fidelio / ISO rule
    const weekOneStart = inputDate.clone().startOf("isoWeek");

    const weekArray = [];

    for (let i = 0; i < totalWeeks; i++) {
      const weekStart = weekOneStart.clone().add(i, "weeks");
      const weekEnd = weekStart.clone().endOf("isoWeek");

      weekArray.push({
        academicYear,
        weekNumber: i + 1,
        startDate: weekStart.toDate(),
        endDate: weekEnd.toDate(),
        timestamp: weekStart.unix(),
      });
    }

    /**
     * 🔹 IMPORTANT:
     * Only delete weeks for THIS academic year
     */
    await Week.deleteMany({ academicYear });

    const created = await Week.insertMany(weekArray);

    return res.json({
      message: "Weeks generated successfully",
      academicYear,
      total: created.length,
      weekOneStart: weekOneStart.format("YYYY-MM-DD"),
      weeks: created,
    });

  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};





// exports.getWeeks = async (req, res) => {
//   try {
//     const weeks = await Week.find().sort({ weekNumber: 1 });

//     const formatted = weeks.map((w) => {
//       const start = moment(w.startDate).format("DD.MM.YYYY");
//       const end = moment(w.endDate).format("DD.MM.YYYY");

//       return `Week ${w.weekNumber}, ${start} - ${end}`;
//     });

//     return res.status(200).json({
//       success: true,
//       data: formatted,
//     });

//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching weeks",
//     });
//   }
// };




exports.getWeeks = async (req, res) => {
  try {
    const weeks = await Week.find().lean();

    // Step 1: enrich weeks with academicYear (derived from endDate)
    const enriched = weeks.map(w => ({
      ...w,
      academicYear: moment(w.endDate).year()
    }));

    // Step 2: sort by academicYear → weekNumber
    enriched.sort((a, b) => {
      if (a.academicYear !== b.academicYear) {
        return a.academicYear - b.academicYear;
      }
      return a.weekNumber - b.weekNumber;
    });

    // Step 3: format output (same pattern as before)
    const formatted = enriched.map(w => {
      const start = moment(w.startDate).format("DD.MM.YYYY");
      const end = moment(w.endDate).format("DD.MM.YYYY");
      return `Week ${w.weekNumber}, ${start} - ${end}`;
    });

    return res.status(200).json({
      success: true,
      data: formatted
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Error fetching weeks"
    });
  }
};

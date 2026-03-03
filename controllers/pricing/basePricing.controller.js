// const BasePricing = require("../../models/BasePricing");
// const PricingSeason = require("../../models/PricingSeason");

// exports.saveBasePricing = async (req, res) => {
//   const { pricingSeasonId, pricingList } = req.body;

//   const season = await PricingSeason.findById(pricingSeasonId);
//   if (!season) return res.status(404).json({ message: "Season not found" });

//   if (season.status !== "DRAFT") {
//     return res.status(400).json({
//       message: "Cannot modify pricing for LIVE season. Create revision instead."
//     });
//   }

//   // Remove old draft pricing first (important)
//   await BasePricing.deleteMany({
//     pricingSeasonId,
//     version: 1
//   });

//   const docs = pricingList.map(p => ({
//     pricingSeasonId,
//     courseId: p.courseId,
//     weekRanges: p.weekRanges,
//     effectiveFrom: season.startDate,
//     version: 1
//   }));

//   await BasePricing.insertMany(docs);

//   res.json({ message: "Base pricing saved (draft)" });
// };




const BasePricing = require("../../models/BasePricing");
const Course = require("../../models/courses");
const Pricing = require("../../models/BasePricing");



// exports.saveBasePricing = async (req, res) => {
//   try {
//     const { pricingList } = req.body;

//     for (const p of pricingList) {
//       let weekFrom, weekTo, weekLabel;

//       if (p.weekName.toLowerCase() === "per week") {
//         weekFrom = 1;
//         weekTo = 999;
//         weekLabel = "Per week";
//       } else {
//         const [from, to] = p.weekName.match(/\d+/g).map(Number);
//         weekFrom = from;
//         weekTo = to;
//         weekLabel = p.weekName;
//       }

//       await BasePricing.findOneAndUpdate(
//         {
//           courseId: p.courseId,
//           weekFrom,
//           weekTo
//         },
//         {
//           $set: {
//             weekLabel,
//             pricePerWeek: p.pricePerWeek
//           }
//         },
//         {
//           upsert: true,
//           new: true
//         }
//       );
//     }

//     res.json({ success: true });
//   } catch (err) {
//     console.error("Save base pricing error:", err);
//     res.status(500).json({ message: "Failed to save base pricing" });
//   }
// };



exports.saveBasePricing = async (req, res) => {
  try {
    const { pricingList } = req.body;

    for (const p of pricingList) {
      let weekFrom, weekTo, weekLabel;

      if (p.weekName.toLowerCase() === "per week") {
        weekFrom = 1;
        weekTo = 999;
        weekLabel = "Per week";
      } else {
        const matches = p.weekName.match(/\d+/g);
        if (!matches || matches.length < 2) continue;

        const [from, to] = matches.map(Number);
        weekFrom = from;
        weekTo = to;
        weekLabel = p.weekName;
      }

      // ✅ IF ID EXISTS → UPDATE BY ID
      if (p._id) {
        const existing = await BasePricing.findById(p._id);

        if (existing) {
          await BasePricing.findByIdAndUpdate(
            p._id,
            {
              weekFrom,
              weekTo,
              weekLabel,
              pricePerWeek: p.pricePerWeek,
              courseId: p.courseId
            },
            { new: true }
          );
          continue;
        }
      }

      // ✅ OTHERWISE → USE EXISTING UPSERT LOGIC
      await BasePricing.findOneAndUpdate(
        {
          courseId: p.courseId,
          weekFrom,
          weekTo
        },
        {
          $set: {
            weekLabel,
            pricePerWeek: p.pricePerWeek
          }
        },
        {
          upsert: true,
          new: true
        }
      );
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Save base pricing error:", err);
    res.status(500).json({ message: "Failed to save base pricing" });
  }
};




exports.getBasePricingByCourse = async (req, res) => {
  const data = await BasePricing.find({ courseId: req.params.courseId });
  res.json(data);
};





exports.getBasePricing = async (req, res) => {
  try {
    const { courseId, seasonId } = req.query;

    const filter = {};
    if (courseId) filter.courseId = courseId;
    if (seasonId) filter.pricingSeasonId = seasonId;

    const pricing = await BasePricing.find(filter);

    return res.status(200).json(pricing);
  } catch (error) {
    console.error("Error fetching base pricing:", error);
    return res.status(500).json({
      message: "Failed to fetch base pricing"
    });
  }
};



exports.getCourseBasePricingTree = async (req, res) => {
  try {
    const courses = await Course.find({}).lean();
    const pricing = await BasePricing.find({}).lean();

    // Group pricing by courseId
    const pricingMap = {};
    pricing.forEach(p => {
      const key = p.courseId.toString();
      if (!pricingMap[key]) pricingMap[key] = [];
      pricingMap[key].push(p);
    });

    const result = courses.map(course => {
      const courseId = course._id.toString();
      const existingPricing = pricingMap[courseId] || [];

      return {
        courseId: course._id,
        courseName: course.title_english,
        week_name: course.week_name,
        minimumDuration: Number(course.minimum_duration),
        maximumDuration: Number(course.maximum_duration),
        pricing: existingPricing.sort(
          (a, b) => a.weekFrom - b.weekFrom
        )
      };
    });

    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch pricing tree" });
  }
};









//new

// exports.createPricing = async (req, res) => {
//   try {
//     const {
//       seasonId,
//       courseId,
//       pricingUnit,
//       weeklyPrices,
//       unitPrice,
//       additionalFees,
//     } = req.body;

//     if (!seasonId || !courseId || !pricingUnit) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     const pricing = await Pricing.create({
//       seasonId,
//       courseId,
//       pricingUnit,
//       weeklyPrices: pricingUnit === "week" ? weeklyPrices : [],
//       unitPrice:
//         pricingUnit !== "week" ? unitPrice : null,
//       additionalFees,
//     });

//     res.status(201).json({
//       message: "Pricing created successfully",
//       data: pricing,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to create pricing" });
//   }
// };


exports.createPricing = async (req, res) => {
  try {
    const {
      _id,
      seasonId,
      courseId,
      pricingUnit,
      weeklyPrices,
      unitPrice,
      additionalFees,
    } = req.body;

    if (!seasonId || !courseId || !pricingUnit) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    let pricing;

    if (_id) {
      // 🔥 UPDATE EXISTING RECORD
      pricing = await Pricing.findByIdAndUpdate(
        _id,
        {
          seasonId,
          courseId,
          pricingUnit,
          weeklyPrices: pricingUnit === "week" ? weeklyPrices : [],
          unitPrice: pricingUnit !== "week" ? unitPrice : null,
          additionalFees,
        },
        { new: true }
      );

      if (!pricing) {
        return res.status(404).json({ message: "Pricing not found" });
      }

      return res.status(200).json({
        message: "Pricing updated successfully",
        data: pricing,
      });
    }

    // 🔥 CREATE NEW RECORD
    pricing = await Pricing.create({
      seasonId,
      courseId,
      pricingUnit,
      weeklyPrices: pricingUnit === "week" ? weeklyPrices : [],
      unitPrice: pricingUnit !== "week" ? unitPrice : null,
      additionalFees,
    });

    res.status(201).json({
      message: "Pricing created successfully",
      data: pricing,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save pricing" });
  }
};




// exports.getPricingList = async (req, res) => {
//   try {
//     const { seasonId } = req.query;

//     if (!seasonId) {
//       return res.status(400).json({ message: "seasonId is required" });
//     }

//     const pricingList = await Pricing.find({ seasonId })
//       .populate("courseId", "title_english")
//       .sort({ createdAt: -1 });

//     res.json(pricingList);
//   } catch (err) {
//     console.error("Fetch pricing error:", err);
//     res.status(500).json({ message: "Failed to fetch pricing list" });
//   }
// };



exports.getPricingList = async (req, res) => {
  try {
    const { seasonId } = req.query;

    if (!seasonId) {
      return res.status(400).json({ message: "seasonId is required" });
    }

    const pricing = await BasePricing.find({ seasonId })
      .populate("courseId", "title_english");

    res.json(pricing);
  } catch (err) {
    console.error("Fetch pricing error:", err);
    res.status(500).json({ message: "Failed to fetch pricing" });
  }
};




exports.getPricingById = async (req, res) => {
  try {
    const { id } = req.params;

    const pricing = await BasePricing.findById(id)
      .populate({
        path: "courseId",
        model: "course", // MUST match mongoose.model('course', ...)
        select: "title_english",
      })
      .populate({
        path: "seasonId",
        select: "name",
      });

    if (!pricing) {
      return res.status(404).json({
        message: "Pricing not found",
      });
    }

    res.status(200).json(pricing);
  } catch (err) {
    console.error("Fetch pricing by id error:", err);
    res.status(500).json({
      message: "Failed to fetch pricing",
    });
  }
};



exports.deletePricing = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Pricing.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Pricing not found" });
    }

    res.status(200).json({
      message: "Pricing deleted successfully",
    });
  } catch (err) {
    console.error("Delete pricing error:", err);
    res.status(500).json({ message: "Failed to delete pricing" });
  }
};

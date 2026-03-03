// const PricingSeason = require("../../models/PricingSeason");

// exports.createSeason = async (req, res) => {
//   const season = await PricingSeason.create(req.body);
//   res.json(season);
// };

// exports.publishSeason = async (req, res) => {
//   const season = await PricingSeason.findById(req.params.id);
//   if (!season) return res.status(404).json({ message: "Season not found" });

//   // prevent re-publish
//   if (season.status === "LIVE") {
//     return res.status(400).json({ message: "Season already live" });
//   }

//   const overlap = await PricingSeason.findOne({
//     status: "LIVE",
//     startDate: { $lte: season.endDate },
//     endDate: { $gte: season.startDate }
//   });

//   if (overlap) {
//     return res.status(400).json({
//       message: "Another LIVE season overlaps this period"
//     });
//   }

//   season.status = "LIVE";
//   await season.save();

//   res.json({ message: "Season published successfully" });
// };


// exports.getAllSeasons = async (req, res) => {
//   try {
//     const seasons = await PricingSeason.find().sort({ startDate: -1 });
//     res.json(seasons);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };




const PricingSeason = require("../../models/PricingSeason");
const BasePricing = require("../../models/BasePricing");


exports.createSeason = async (req, res) => {
  const season = await PricingSeason.create(req.body);
  res.json(season);
};

exports.getAllSeasons = async (req, res) => {
  res.json(await PricingSeason.find());
};

// exports.publishSeason = async (req, res) => {
//   await PricingSeason.updateMany({}, { status: "DRAFT" });
//   await PricingSeason.findByIdAndUpdate(req.params.id, { status: "LIVE" });
//   res.json({ message: "Season published" });
// };


exports.publishSeason = async (req, res) => {
  const { id } = req.params;

  // 1️⃣ Check pricing exists
 const pricingExists = await BasePricing.exists({
 seasonId: id
});


  if (!pricingExists) {
    return res.status(400).json({
      message: "Base pricing not added for this season"
    });
  }

  // 2️⃣ Publish season
  await PricingSeason.findByIdAndUpdate(id, {
    status: "LIVE"
  });

  res.json({ message: "Season published" });
};
const SeasonPricing = require("../../models/SeasonPrice");

exports.saveSeasonPricing = async (req, res) => {
  await SeasonPricing.insertMany(req.body);
  res.json({ message: "Season discounts saved" });
};



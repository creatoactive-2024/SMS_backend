const mongoose = require("mongoose");

const seasonPricingSchema = new mongoose.Schema({
  pricingSeasonId: mongoose.Schema.Types.ObjectId,
  courseId: mongoose.Schema.Types.ObjectId,
  weekFrom: Number,
  weekTo: Number,
  discountType: { type: String, enum: ["PERCENT", "FLAT"] },
  discountValue: Number
});

module.exports = mongoose.model("SeasonPricing", seasonPricingSchema);

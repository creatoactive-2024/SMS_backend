// models/Promotion.js
const mongoose = require("mongoose");

const PromotionSchema = new mongoose.Schema({
  name: String,

  pricingSeasonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PricingSeason",
    required: true
  },

  startDate: Date,
  endDate: Date,

  discountType: {
    type: String,
    enum: ["PERCENT", "FLAT"]
  },

  discountValue: Number,

  applicableCourseIds: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Course" }
  ],

  status: {
    type: String,
    enum: ["ACTIVE", "INACTIVE"],
    default: "ACTIVE"
  }
});

module.exports = mongoose.model("Promotion", PromotionSchema);

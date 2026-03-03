// models/PricingSeason.js
const mongoose = require("mongoose");

const PricingSeasonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },

  status: {
    type: String,
    enum: ["DRAFT", "LIVE", "ARCHIVED"],
    default: "DRAFT"
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("PricingSeason", PricingSeasonSchema);

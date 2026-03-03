const mongoose = require("mongoose");

const WeekSchema = new mongoose.Schema({
  weekNumber: Number,
  startDate: Date,
  endDate: Date,
  timestamp: Number, // start date unix timestamp
});

module.exports = mongoose.model("Week", WeekSchema);

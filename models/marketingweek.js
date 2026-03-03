const mongoose = require('mongoose');

const marketingWeekSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 500 },
  school_name: { type: String, required: true, maxlength: 500 },
  school_id: { type: Number, required: true },
  starting_week: { type: Number, required: true },
  no_of_week: { type: Number, required: true },
  additional_week: { type: String, required: true, maxlength: 50 },
});

const MarketingWeek = mongoose.model('marketingweek', marketingWeekSchema);

module.exports = MarketingWeek;

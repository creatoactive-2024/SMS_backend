const mongoose = require('mongoose');

const schema = mongoose.Schema;

const insuranceWeekSchema = new schema({
    title: { type: String, required: true },
    number_of_weeks: { type: String },
    additional_week: { type: Boolean },
   
    
    created_date: {
        type: Date,
        default: Date.now,
      },
      modified_date: {
        type: Date,
        default: Date.now,
      },
});

const insuranceWeek= mongoose.model('insuranceweeks', insuranceWeekSchema);

module.exports = insuranceWeek;

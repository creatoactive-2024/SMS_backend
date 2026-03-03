const mongoose = require('mongoose');

const weekCostSchema = new mongoose.Schema({
    title: { type: String, required: true },
    school_id: { type: Number,},
    school_name: { type: [String], required: true },
    starting_lesson: { type: String, required: true },
    number_of_issue: { type: String, },
    additional_lesson: { type: Boolean },
    number_of_lesson: { type: String, },
    
    created_date: { type: Date, default: Date.now },
    modified_date: { type: Date, default: Date.now }
  });
  

const WeekCost = mongoose.model('weekcosts', weekCostSchema);

module.exports = WeekCost;

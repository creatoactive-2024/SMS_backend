const mongoose = require("mongoose");

const SpecialSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  cost_center: {
    type: String,
  },

  active: {
    type: Boolean,
  },

  based_on: {
    type: String,
    required: true,
  },
 
  valid_from: {
    type: Date,
    required: true,
  },
  valid_until: {
    type: Date,
    required: true,
  },

  availibility_type: {
    type: String,
    required: true,
  },
  value_for: {
    type: String,
    required: true,
  },
  depending_on_student_status: {
    type: Boolean,
   
  },
  type_of_discount: {
    type: String,
   
  },
  percentage: {
    type: String,
    required: true,
  },
  type: {
    type: String,
   
  },
  course: {
    type: [String],
   
  },
  depending_on_duration: {
    type: Boolean,
   
  },

  agencies_grouped_by:{
    type: String,
  },

  created_date: {
    type: Date,
    default: Date.now,
  },
  modified_date: {
    type: Date,
    default: Date.now,
  },
});

const Special = mongoose.model("specials", SpecialSchema);

module.exports = Special;

// availibility_type  value_for  depending_on_student_status  type_of_discount  percentage  type  course depending_on_duration

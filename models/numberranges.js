// name category initial_counter start_counter minimum_counter number_format 



const mongoose = require("mongoose");

const NumberRangeSchema = new mongoose.Schema({
    name: {
    type: String,
    required: true,
  },

  category: {
    type: String,
  },

  initial_counter: {
    type: String,
  },
  start_counter: {
    type: String,
  },
  minimum_counter: {
    type: String,
  },
  number_format: {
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

const NumberRange = mongoose.model("numberranges", NumberRangeSchema);

module.exports = NumberRange;

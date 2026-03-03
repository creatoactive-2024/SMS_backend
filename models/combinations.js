

const mongoose = require("mongoose");

const CombinationsSchema = new mongoose.Schema({
    name: {
    type: String,
    required: true,
  },
  used_for: {
    type: String,
    required: true,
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

const Combinations = mongoose.model(
  "combinations",
  CombinationsSchema
);

module.exports = Combinations;

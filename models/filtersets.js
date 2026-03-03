const mongoose = require("mongoose");

const FilterSetsSchema = new mongoose.Schema({
    name: {
    type: String,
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

const FilterSets = mongoose.model(
  "filtersets",
  FilterSetsSchema
);

module.exports = FilterSets;

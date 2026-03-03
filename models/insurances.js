const mongoose = require('mongoose');

const insuranceSchema = new mongoose.Schema({
  provider: {
    type: String,
    required: true,
  },

  title_english: {
    type: String,
    required: true,
  },
  title_portuguese: {
    type: String,
  },
  title_spanish: {
    type: String,
  },
  number: {
    type: String,
  },
  price_structure: {
    type: String,
  },
  cost_center: {
    type: String,
  },
  frontend_name_english: {
    type: String,
  },
  frontend_name_portugle: {
    type: String,
  },
  frontend_name_spanish: {
    type: String,
  },
  class_of_icons: {
    type: String,
  },
  templates: {
    type: [String],
  },



  created_date: {
    type: Date,
    default: Date.now,
    required: true,
  },
  modified_date: {
    type: Date,
    default: Date.now,
    required: true,
  },
});

const Insurance = mongoose.model('insurances', insuranceSchema);

module.exports = Insurance;

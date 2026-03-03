const mongoose = require("mongoose");

const VisaTypesSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  fields: {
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

const VisaTypes = mongoose.model(
  "visatypes",
  VisaTypesSchema
);

module.exports = VisaTypes;

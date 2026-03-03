// name type schools languages standard_language


const mongoose = require("mongoose");

const OnlineFormSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  schools: {
    type: [String],
    required: true,
  },

  languages: {
    type: [String],
    required: true,
  },

  standard_language: {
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

const OnlineForm = mongoose.model(
  "onlineforms",
  OnlineFormSchema
);

module.exports = OnlineForm;

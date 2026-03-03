const mongoose = require("mongoose");

const AppTemplateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  correspondence_languages: {
    type: [String],
  },

  school: {
    type: [String],
  },
  overview: {
    type: [String],
  },
  check_box: {
    type: String,
  },

  recipient_group: {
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

const AppTemplate = mongoose.model("apptemplates", AppTemplateSchema);

module.exports = AppTemplate;

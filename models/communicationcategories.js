const mongoose = require("mongoose");

const CommunicationCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  code: {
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

const CommunicationCategory = mongoose.model(
  "communicationcategories",
  CommunicationCategorySchema
);

module.exports = CommunicationCategory;

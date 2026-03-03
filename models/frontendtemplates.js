

const mongoose = require("mongoose");

const FrontendTemplateSchema = new mongoose.Schema({
    name: {
    type: String,
    required: true,
  },
  used_for: {
    type: String,
    required: true,
  },
  source_text: {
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

const FrontendTemplate = mongoose.model(
  "frontendtemplates",
  FrontendTemplateSchema
);

module.exports = FrontendTemplate;

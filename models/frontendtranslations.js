

const mongoose = require("mongoose");

const FrontendTranslationSchema = new mongoose.Schema({
  key: {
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

const FrontendTranslation = mongoose.model(
  "frontendtranslations",
  FrontendTranslationSchema
);

module.exports = FrontendTranslation;

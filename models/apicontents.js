// released title_english title_spanish title_portuguese type content_english content_spanish content_portuguese


const mongoose = require("mongoose");

const ApiContentSchema = new mongoose.Schema({
    title_english: {
    type: String,
    required: true,
  },
  released: {
    type: Boolean,
  },
 
  title_spanish: {
    type: String,
  },
  title_portuguese: {
    type: String,
  },
  type: {
    type: String,
  },
  content_english: {
    type: String,
  },
  content_spanish: {
    type: String,
  },
  content_portuguese: {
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

const ApiContent = mongoose.model(
  "apicontents",
  ApiContentSchema
);

module.exports = ApiContent;

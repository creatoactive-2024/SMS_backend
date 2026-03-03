const mongoose = require("mongoose");

const FontsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  regular: {
    type: String,
  },

  italic: {
    type: String,
  },
  bold: {
    type: String,
  },
  bold_italic: {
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

const Fonts = mongoose.model(
  "fonts",
  FontsSchema
);

module.exports = Fonts;


// name regular italic bold bold_italic

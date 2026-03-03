// name margin_left margin_top width type display_on edit_content_generating_pdf font font_style font_size char_spacing

const mongoose = require('mongoose');

const AdditionalFieldSchema = new mongoose.Schema({
  
    name: {
    type: String,
    required: true,
  },
  margin_left: {
    type: String,
  },
  margin_top: {
    type: String,
  },
  width: {
    type: String,
    required: true,
  },
  type: {
    type: String,
  },
  display_on: {
    type: String,
  },
  edit_content_generating_pdf: {
    type: String,
  },
  font: {
    type: String,
  },
  font_style: {
    type: String,
  },
  font_size: {
    type: String,
  },

  char_spacing: {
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

const AdditionalField = mongoose.model('additionalfields', AdditionalFieldSchema);

module.exports = AdditionalField;

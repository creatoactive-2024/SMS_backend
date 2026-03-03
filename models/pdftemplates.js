// name layout type schools inboxes languages user_defined_sign


const mongoose = require('mongoose');

const PdfTemplateSchema = new mongoose.Schema({
  
    name: {
    type: String,
    required: true,
  },
  layout: {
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
  inboxes: {
    type: String,
    required: true,
  },
  languages: {
    type: String,
    required: true,
  },
  user_defined_sign: {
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

const PdfTemplate = mongoose.model('pdftemplates', PdfTemplateSchema);

module.exports = PdfTemplate;

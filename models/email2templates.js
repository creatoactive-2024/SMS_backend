// name available_overview available_school correspondence_languages preticked_setting default_identity
// cc_semicolon bcc_semicolon html


// name available_overview available_school correspondence_languages preticked_setting default_identity
// cc_semicolon bcc_semicolon html



const mongoose = require('mongoose');

const Email2TemplateSchema = new mongoose.Schema({
  
    name: {
    type: String,
    required: true,
  },
 
  available_overview: {
    type: String,
  },
 
  available_school: {
    type: String,
  },
  correspondence_languages: {
    type: [String],
  },
  preticked_setting: {
    type: String,
  },

  default_identity: {
    type: String,
  },

  cc_semicolon: {
    type: String,
  },
  bcc_semicolon: {
    type: String,
  },
  html: {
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

const Email2Template = mongoose.model('email2templates', Email2TemplateSchema);

module.exports = Email2Template;

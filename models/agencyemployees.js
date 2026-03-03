// main_contact_person salutation firstname surname email 
// phone fax skype note department



const mongoose = require('mongoose');

const AgencyEmployee = new mongoose.Schema({
  
    main_contact_person: {
    type: Boolean,
  },
  salutation: {
    type: String,
    required: true,
  },
  agent: {
    type: String,
    required: true,
  },
  firstname: {
    type: String,
    required: true,
  },
  surname: {
    type: String,
    required: true,
  },


  email: {
    type: String,
  },
  phone: {
    type: Number,
  },
  fax: {
    type: String,
  },
  skype: {
    type: String,
  },
  note: {
    type: String,
  },
  department: {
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

const agencyemployee = mongoose.model('agencyemployees', AgencyEmployee);

module.exports = agencyemployee;

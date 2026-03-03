
const mongoose = require('mongoose');

const ContactAdminSchema = new mongoose.Schema({
  
    salutation: {
    type: String,
    required: true,
  },
  first_name: {
    type: String,
    required: true,
  },
  surname: {
    type: String,
    required: true,
  },
  dob: {
    type: Date,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
  },
  fax: {
    type: String,
  },
  skype: {
    type: String,
  },
  address: {
    type: [String],
  },
  note: {
    type: String,
  },

  course_info_givenby: {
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

const ContactAdmin = mongoose.model('contactadmins', ContactAdminSchema);

module.exports = ContactAdmin;

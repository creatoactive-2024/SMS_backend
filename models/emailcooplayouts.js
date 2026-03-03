const mongoose = require('mongoose');

const EmailCoOpLayout2Schema = new mongoose.Schema({
  
    name: {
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

const EmailCoOpLayout2 = mongoose.model('emailcooplayouts', EmailCoOpLayout2Schema);

module.exports = EmailCoOpLayout2;

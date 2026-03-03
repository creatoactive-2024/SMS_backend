


const mongoose = require('mongoose');

const TypeOfContactSchema = new mongoose.Schema({
  
    title: {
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

const TypeOfContact = mongoose.model('typeofcontacts', TypeOfContactSchema);

module.exports = TypeOfContact;

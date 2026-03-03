
const mongoose = require('mongoose');

const AgeGroupsSchema = new mongoose.Schema({
  
    name: {
    type: String,
    required: true,
  },
  age_from: {
    type: String,
    required: true,
  },
  age_until: {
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

const AgeGroups = mongoose.model('agegroups', AgeGroupsSchema);

module.exports = AgeGroups;

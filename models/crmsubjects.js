


const mongoose = require('mongoose');

const CrmSubjectSchema = new mongoose.Schema({
  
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

const CrmSubject = mongoose.model('crmsubjects', CrmSubjectSchema);

module.exports = CrmSubject;

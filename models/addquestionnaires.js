


const mongoose = require('mongoose');

const AddQuestionnairesSchema = new mongoose.Schema({
  
    name: {
    type: String,
    required: true,
  },
  school_name: {
    type: [String],
    required: true,
  },
  inbox: {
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

const AddQuestionnaires = mongoose.model('addquestionnaires', AddQuestionnairesSchema);

module.exports = AddQuestionnaires;

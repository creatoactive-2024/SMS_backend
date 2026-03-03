const mongoose = require('mongoose');

const AddQuestionSchema = new mongoose.Schema({
  
    topic: {
    type: String,
    required: true,
  },
  type_answer: {
    type: String,
    required: true,
  },
  depending_on: {
    type: String,
  },

  question_english: {
    type: String,
  },
  question_spanish: {
    type: String,
  },
  question_portuguese: {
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

const AddQuestion = mongoose.model('addquestions', AddQuestionSchema);

module.exports = AddQuestion;

const mongoose = require('mongoose');

const courseLanguageSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  name_english: {
    type: String,
    required: true,
  },
  name_portuguese: {
    type: String,
  },
  name_spanish: {
    type: String,
  },
  class_for_icon: {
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

const CourseLanguage = mongoose.model('courselanguages', courseLanguageSchema);

module.exports = CourseLanguage;

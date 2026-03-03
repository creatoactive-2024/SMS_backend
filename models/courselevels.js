const mongoose = require('mongoose');

const courseLevelSchema = new mongoose.Schema({
  name: { type: String,  maxlength: 1000 },
  name_english: { type: String, required: true, maxlength: 500 },
  name_portuguese: { type: String,  maxlength: 500 },
  name_spanish: { type: String, maxlength: 500 },
  school_id: { type: Number, },
  school_name: { type:  [String], maxlength: 500 },
  nickname: { type: String, required: true, maxlength: 50 },
  type: { type: String, maxlength: 50 },
  created_date: { type: Date,  },
  modified_date: { type: Date,  },
});

const CourseLevel = mongoose.model('courselevels', courseLevelSchema);
module.exports = CourseLevel;

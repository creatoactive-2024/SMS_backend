const mongoose = require('mongoose');

const courseWeekSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 500 },
  created_date: { type: Date, required: true },
  modified_date: { type: Date, required: true },
  school_id: { type: Number, required: true },
  school_name: { type: String, required: true, maxlength: 1000 },
  no_of_lesson: { type: Number, required: true },
  additional_lesson: { type: String, required: true, maxlength: 20 },
  starting_lesson: { type: Number, required: true },
  type: { type: String, required: true, maxlength: 500 },
  academicYear: {
  type: Number,
  required: true,
  index: true
},

});

const CourseWeek = mongoose.model('courseweek', courseWeekSchema);

module.exports = CourseWeek;

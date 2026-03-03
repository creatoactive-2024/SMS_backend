const mongoose = require('mongoose');

const courseDefaultTimeSchema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 500 },
  from_time: { type: String, required: true, maxlength: 50 },
  to_time: { type: String, required: true, maxlength: 50 },
  lesson_per_day: { type: Number, required: true },
});

const CourseDefaultTime = mongoose.model('coursedefaulttime', courseDefaultTimeSchema);

module.exports = CourseDefaultTime;

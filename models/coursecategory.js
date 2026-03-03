const mongoose = require('mongoose');

const courseCategorySchema = new mongoose.Schema({
  name: { type: String, maxlength: 1000 },
  name_english: { type: String, required: true, maxlength: 500 },
  name_portuguese: { type: String, maxlength: 500 },
  name_spanish: { type: String, maxlength: 500},
  school_id: { type: Number, },
  school_name: { type: [String], maxlength: 500 },
  block_content: { type: String, required: true },
  cost_center: { type: String, maxlength: 50 },
  class_for_icon: { type: String, maxlength: 50 },
  modified_date: { type: Date, },
  created_date: { type: Date,  },
});

const CourseCategory = mongoose.model('coursecategory', courseCategorySchema);

module.exports = CourseCategory;

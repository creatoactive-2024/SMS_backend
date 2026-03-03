// name_english name_spanish name_portuguese cateory

const mongoose = require("mongoose");

const OverarchingCoursesSchema = new mongoose.Schema({
    name_english: {
    type: String,
    required: true,
  },
  name_spanish: {
    type: String,
  },
 
  name_portuguese: {
    type: String,
  },
  category: {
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

const OverarchingCourses = mongoose.model(
  "overarchingcourses",
  OverarchingCoursesSchema
);

module.exports = OverarchingCourses;

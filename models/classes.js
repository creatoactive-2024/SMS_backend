const mongoose = require("mongoose");

const classesSchema = new mongoose.Schema({
  class_name: {
    type: String,
    required: true,
  },
  colour: {
    type: String,
  },
  weeks: {
    type: Number,
    required: true,
  },
  internalComment: {
    type: String,
  },
  automaticLevelChange1: {
    type: String,
  },
  automaticLevelChange2: {
    type: String,
  },
  
  courses: {
    type: [String],
  },
  level: {
    type: String,
  },
  weekdays: {
    type: [String],
  },

  from: {
    type: String,
  },
  end: {
    type: String,
  },
  lessons: {
    type: String,
  },
  start_date: {
    type: Date,
  },
  classrooms: {
    type: [String],
  },
  teacher: {
    type: String,
  },
  content: {
    type: String,
  },
});

const classes = mongoose.model("Classes", classesSchema);

module.exports = classes;

const mongoose = require("mongoose");

const DummyClassesSchema = new mongoose.Schema({
  class_name: {
    type: String,
    required: true,
  },
  class_id:{type:String},
  colour: {
    type: String,
  },
  weeks: {
    type: Number,
    required: true,
  },
  internalComment: {
    type: String,
    required: true,
  },
  automaticLevelChange: {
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

const DummyClasses = mongoose.model("dummyclasses", DummyClassesSchema);

module.exports = DummyClasses;

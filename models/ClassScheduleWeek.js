// models/ClassScheduleWeek.js
const mongoose = require("mongoose");

const ClassScheduleWeekSchema = new mongoose.Schema({
  class_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true,
  },

  week_no: Number,
  week_start: Date,
  week_end: Date,

  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Teacher",
  },

  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
  },

  start_time: String,
  end_time: String,

  edited: {
    type: Boolean,
    default: false,
  },

  students: [
    {
      student_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
      status: {
        type: String,
        default: "scheduled",
      },
    },
  ],

  created_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("ClassScheduleWeek", ClassScheduleWeekSchema);

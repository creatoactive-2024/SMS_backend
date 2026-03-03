const mongoose = require('mongoose');

const classroomSchema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 500 },
  class_max_students: { type: Number, required: true },
  building_id: { type: Number,},
  building_name: { type: String, required: true, maxlength: 500 },
  floor_id: { type: Number, },
  floor_name: { type: String,  maxlength: 500 },
  class_online: { type: String, maxlength: 20 },
  characteristics_tag: { type: String,  },
  class_note: { type: String, },
});

const Classroom = mongoose.model('classrooms', classroomSchema);

module.exports = Classroom;

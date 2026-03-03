const mongoose = require('mongoose');

const classInstanceSchema = new mongoose.Schema({
  /* parent package */
  packageId: { type: mongoose.Schema.Types.ObjectId, ref: 'classpackage', required: true, index: true },

  /* week counters */
  weekNumber: { type: Number, required: true }, // 1..totalWeeks inside package
  globalWeek: { type: Number, required: true, index: true }, // 1-52 from your Week table

  /* when & what day */
  weekday: { type: String, trim: true, required: true }, // "Monday"
  realDate: { type: Date, required: true, index: true }, // actual calendar date

  /* time slot */
  startTime: { type: String, trim: true, required: true }, // "HH:mm"
  endTime: { type: String, trim: true, required: true }, // "HH:mm"

  /* resources */
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' },
  room: { type: String, trim: true }, // stores Classroom.title (or _id if you prefer)


students: [
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
    joinedDate: { type: Date, default: Date.now },
    paymentScheme: { type: String },  
    room: { type: String },
    weekday: { type: String },
    time: { type: String }
  }
],


  /* life-cycle */
  status: {
    type: String,
    enum: ['scheduled', 'completed', 'cancelled'],
    default: 'scheduled',
    index: true
  },

  /* audit */
  created_date: { type: Date, default: Date.now },
  modified_date: { type: Date, default: Date.now }
}, { timestamps: true });

/* speed helpers for scheduling screens */
classInstanceSchema.index({ globalWeek: 1, status: 1 });
classInstanceSchema.index({ realDate: 1, status: 1 });

module.exports = mongoose.model('classinstance', classInstanceSchema);
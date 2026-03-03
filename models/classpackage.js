const mongoose = require('mongoose');

const classPackageSchema = new mongoose.Schema({
  /* ---------- header ---------- */
  class_name: { type: String, required: true, trim: true },

  /* courses selected in the form (array of course titles) */
  course_list: [{ type: String, trim: true }],

  /* how many package-weeks the class will run */
  totalWeeks: { type: Number, required: true, min: 1 },

  /* first global week number (taken from your week-dropdown) */
  startWeek: { type: Number, required: true, min: 1, max: 52 },

  level: { type: String, required: true },


  /* repeating blocks (same structure you send from Ant form) */
  blocks: [{
    weekdays: [{ type: String, trim: true }], // ["Monday","Wednesday"]
    schedule: { type: String, trim: true }, // "Individual" or "09:00 - 12:00"
    from: { type: String, trim: true }, // "HH:mm" when Individual
    end: { type: String, trim: true }, // "HH:mm" when Individual
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' },
    classrooms: { type: String, trim: true }, // room title (matches Classroom.title)
    lessons: { type: String, trim: true },
    content: { type: String, trim: true }
  }],

  /* audit */
createdBy: {
  type: String
},
  created_date: { type: Date, default: Date.now },
  modified_date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('classpackage', classPackageSchema);
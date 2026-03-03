const mongoose = require('mongoose');
const candidateCourseSchema = new mongoose.Schema({ 
  candidate_id: { type: String},
  category: { type: String, maxlength: 200 },
  category_id: { type: Number  },
  course: { type: String,  maxlength: 200 },
  course_id: { type: Number,   },
  level: { type: String,   maxlength: 200 },
  level_id: { type: Number  },
  lessons: { type: Number  },
  no_of_weeks: { type: Number  },
  course_from_date: { type: Date  },
  course_to_date: { type: Date },
  flexible_assignment: { type: String , maxlength: 20 },
  flexible_assignment_note: { type: String  },
  additional_services : { type: [String] },

  preferred_course_start_weekday: { type: String},
    promotion_code: { type: String},
     name_of_classmate: { type: String},
      course_advisor: { type: String},
       trial_lesson: { type: String},


});

const CandidateCourse = mongoose.model('candidatecourses', candidateCourseSchema);

module.exports = CandidateCourse;

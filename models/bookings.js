const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({ 
  candidate_id: { type: String},
  category: { type: String, maxlength: 200 },
  courses: { type: String,  maxlength: 200 },
  level: { type: String,   maxlength: 200 },
  lessons: { type: Number  },
  weeks: { type: Number  },
  course_from_date: { type: Date  },
  course_to_date: { type: Date },
  class_id : { type: String},
  preferred_course_start_weekday: { type: String},
  class_max_students:{type:String},
  teacher:{type:String},
  status: {
    type: String,
    enum: ['booked', 'waiting'], // Define possible values for status
    default: 'booked', // Default status is booked
  },});

const Booking = mongoose.model('bookings', bookingSchema);

module.exports = Booking;

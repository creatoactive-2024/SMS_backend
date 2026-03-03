const mongoose = require('mongoose');

const EnquirySchema = new mongoose.Schema({
  password: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/.+@.+\..+/, 'Please enter a valid email address'], // Basic email validation
  },
  name: {
    type: String,
    required: true,
  },
  lastname: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  otp: {
    type: String,
  },
  goal: {
    type: String,
    required: true,
  },
  course_start: {
    type: String, // Date format for course start date
    required: true,
  },
  course_duration: {
    type: String, // Assuming duration is given as a string, like "3 months"
    required: true,
  },
  accommodation: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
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

const Enquiry = mongoose.model('newenquiries', EnquirySchema);

module.exports = Enquiry;

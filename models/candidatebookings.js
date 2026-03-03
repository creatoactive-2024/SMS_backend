const mongoose = require('mongoose');

const candidateBookingSchema = new mongoose.Schema({
  candidate_id: { type: String }, // Add unique constraint
  agent_name: { type: String,  maxlength: 500 },
  agent_id: { type: Number },
  agent_employee_name: { type: String,   maxlength: 500 },
  agent_employee_id: { type: Number },
  payment_method: { type: String, maxlength: 50 },
  partial_payment: { type: String, maxlength: 50 },
  agent_comment: { type: String },
  agent_currency: { type: String,   maxlength: 50 },
  salesperson: { type: String, maxlength: 500 },
  salesperson_id: { type: Number },
  voucher_code: { type: String },
  other_note: { type: String},
  student_status: { type: String,  maxlength: 100 },
  hear_about_us: { type: String,  maxlength: 500 },
});

const CandidateBooking = mongoose.model('candidatebookings', candidateBookingSchema);

module.exports = CandidateBooking;

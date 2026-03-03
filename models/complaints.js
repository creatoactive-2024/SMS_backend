const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  complaintdate: {
    type: Date,
    required: true,
  },
  student: {
    type: String,
    required: true,
  },
  area: {
    type: String,
    required: true,
  },
  note: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
  followup: {
    type: Date,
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

const Complaints = mongoose.model("complaints", complaintSchema);

module.exports = Complaints;

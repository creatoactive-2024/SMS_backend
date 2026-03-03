// title  display  based_on  school  agency_client direct_booking  consider_specific  booking_type currency
const mongoose = require('mongoose');

const TailorMadeReportSchema = new mongoose.Schema({
  
    title: {
    type: String,
    required: true,
  },
  display: {
    type: String,
    required: true,
  },
  based_on: {
    type: String,
    required: true,
  },
  school: {
    type: [String],
  },
  agency_client: {
    type: Boolean,
  },
  direct_booking: {
    type: Boolean,
  },
  consider_specific: {
    type: String,
  },
  booking_type: {
    type: String,
  },
  currency: {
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

const TailorMadeReport = mongoose.model('tailormadereports', TailorMadeReportSchema);

module.exports = TailorMadeReport;

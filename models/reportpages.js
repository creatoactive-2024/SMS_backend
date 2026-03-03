
const mongoose = require('mongoose');

const ReportPagesSchema = new mongoose.Schema({
  
    title: {
    type: String,
    required: true,
  },
  report_should_display: {
    type: [String],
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

const ReportPages = mongoose.model('reportpages', ReportPagesSchema);

module.exports = ReportPages;

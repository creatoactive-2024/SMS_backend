const mongoose = require('mongoose');

const EmailHtmlLayoutSchema = new mongoose.Schema({
  
    name: {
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

const EmailHtmlLayout = mongoose.model('emailhtmllayouts', EmailHtmlLayoutSchema);

module.exports = EmailHtmlLayout;

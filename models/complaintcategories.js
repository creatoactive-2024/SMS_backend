


const mongoose = require('mongoose');

const ComplaintCategorySchema = new mongoose.Schema({
  
    title: {
    type: String,
    required: true,
  },
  nickname: {
    type: String,
    required: true,
  },
  area: {
    type: String,
    required: true,
  },
  description: {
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

const ComplaintCategory = mongoose.model('complaintcategories', ComplaintCategorySchema);

module.exports = ComplaintCategory;

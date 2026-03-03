


const mongoose = require('mongoose');

const ComplaintSubCategorySchema = new mongoose.Schema({
  
    title: {
    type: String,
    required: true,
  },
  nickname: {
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

const ComplaintSubCategory = mongoose.model('complaintsubcategories', ComplaintSubCategorySchema);

module.exports = ComplaintSubCategory;

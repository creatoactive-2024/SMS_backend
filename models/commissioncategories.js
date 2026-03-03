const mongoose = require('mongoose');

const commissioncategoriesSchema = new mongoose.Schema({
  
  title: {
    type: String,
    required: true,
  },
  note: {
    type: String,
  },
  structure: {
    type: String,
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

const CommissionCategories = mongoose.model('commissioncategories', commissioncategoriesSchema);

module.exports = CommissionCategories;

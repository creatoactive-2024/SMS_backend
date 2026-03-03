

const mongoose = require('mongoose');

const AddScaleSchema = new mongoose.Schema({
  
    name: {
    type: String,
    required: true,
  },
  number_of_valuation: {
    type: Number,
    required: true,
  },
  type: {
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

const AddScale = mongoose.model('addscales', AddScaleSchema);

module.exports = AddScale;

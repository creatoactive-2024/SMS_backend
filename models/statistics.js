
const mongoose = require('mongoose');

const StatisticSchema = new mongoose.Schema({
  
    name: {
    type: String,
    required: true,
  },
  base: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  visualisation: {
    type: String,
    required: true,
  },
  country: {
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

const Statistic = mongoose.model('statistics', StatisticSchema);

module.exports = Statistic;

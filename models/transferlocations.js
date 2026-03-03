const mongoose = require('mongoose');

const transferLocationSchema = new mongoose.Schema({
 
  name_english: {
    type: String,
    required: true,
  },
  name_portuguese: {
    type: String,
    
  },
  name_spanish: {
    type: String,
    
  },
  nickname: {
    type: String,
    required: true,
  },
  schools: {
    type: [String],
    required: true,
  },
  address: {
    type: String,
    
  },
  created_date: {
    type: Date,
    default: Date.now,
    required: true,
  },
  modified_date: {
    type: Date,
    default: Date.now,
    required: true,
  },
});

const TransferLocation = mongoose.model('transferlocation', transferLocationSchema);

module.exports = TransferLocation;

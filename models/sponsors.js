const mongoose = require('mongoose');

const sponsorSchema = new mongoose.Schema({
  
  name: {
    type: String,
    required: true,
  },
  nickname: {
    type: String,
    required: true,
  },
  school: {
    type: [String],
    required: true,
  },
  sponsoring: {
    type: String,
    required: true,
  },
  address: {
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

const Sponsor = mongoose.model('sponsors', sponsorSchema);

module.exports = Sponsor;

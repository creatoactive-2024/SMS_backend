const mongoose = require('mongoose');

const schoolSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 500 },
  address: { type: String, required: true },
  datetime: { type: Date, required: true },
});

const School = mongoose.model('school', schoolSchema);

module.exports = School;

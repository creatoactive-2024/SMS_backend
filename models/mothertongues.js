const mongoose = require('mongoose');

const motherTongueSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 500 },
});

const MotherTongue = mongoose.model('mothertongue', motherTongueSchema);

module.exports = MotherTongue;

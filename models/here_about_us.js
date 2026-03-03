const mongoose = require('mongoose');

const hereAboutUsSchema = new mongoose.Schema({
  school_id: { type: Number, required: true },
  school_name: { type: String, required: true, maxlength: 500 },
  name: { type: String, required: true, maxlength: 500 },
});

const HereAboutUs = mongoose.model('hereaboutus', hereAboutUsSchema);

module.exports = HereAboutUs;

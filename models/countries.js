const mongoose = require('mongoose');

const countrySchema = new mongoose.Schema({
  short_name: { type: String, required: true, maxlength: 10 },
  nationality: { type: String, maxlength: 500 },
  name: { type: String, required: true, maxlength: 500 },
});

const Country = mongoose.model('Countries', countrySchema);

module.exports = Country;

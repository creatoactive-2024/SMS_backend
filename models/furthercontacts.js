const mongoose = require('mongoose');

const furtherContactSchema = new mongoose.Schema({
  candidate_id: { type: String, required: true },
  further_type: { type: String, required: true, maxlength: 100 },
  further_firstname: { type: String, required: true, maxlength: 500 },
  further_surname: { type: String, required: true, maxlength: 500 },
  further_phone: { type: String,maxlength: 20 },
  further_email: { type: String,  maxlength: 500 },
});

const FurtherContact = mongoose.model('furthercontact', furtherContactSchema);

module.exports = FurtherContact;

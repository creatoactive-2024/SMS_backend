const mongoose = require('mongoose');

const candidateAddressSchema = new mongoose.Schema({
  candidate_id: { type: String, required: true }, // Add unique constraint
  address: { type: String },
  address_addon: { type: String },
  zipcode: { type: String , maxlength: 50 },
  city: { type: String , maxlength: 50 },
  state: { type: String , maxlength: 50 },
  country: { type: String , maxlength: 50 },
  country_id: { type: Number  },
  phone: { type: String , maxlength: 20 },
  office: { type: String, maxlength: 20 },
  cellphone: { type: String,   maxlength: 20 },
  email: { type: String,  maxlength: 1000 },
  automated_email: { type: String,   maxlength: 20 },
  profession: { type: String,   maxlength: 100 },
  social_security_number: { type: String, maxlength: 100 },
  fax: { type: String,  maxlength: 20 },
  company: { type: String,  maxlength: 100 },
  billing_address: { type: String  },
  billing_zipcode: { type: String,   maxlength: 20 },
  billing_city: { type: String,  maxlength: 50 },
  billing_country_id: { type: Number},
  billing_country: { type: String,  maxlength: 500 },
  emergency_relation: { type: String,  maxlength: 100 },
  emergency_name: { type: String, maxlength: 500 },
  emergency_email: { type: String,  maxlength: 500 },
  emergency_language: { type: String,  maxlength: 500 },
  emergency_phone: { type: String,  maxlength: 20 },
  consent :{ type: String  },
  emails: [
    {
      email: {
        type: String,
       
      }
    }
  ]
});

const CandidateAddress = mongoose.model('candidateaddresses', candidateAddressSchema);

module.exports = CandidateAddress;

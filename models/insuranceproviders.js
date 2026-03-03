const mongoose = require('mongoose');

const schema = mongoose.Schema;

const insuranceProviderSchema = new schema({
    company: { type: String, required: true },
    contact_person: { type: String },
    address: { type: String },
    address_addon: { type: String },
    postal_code: { type: String },
    city: { type: String },
    country: { type: String },
    phone: { type: String },
    phone2: { type: String },
    fax: { type: String },
    skype: { type: String },
    email: { type: String },
    homepage: { type: String },
    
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

const insuranceProvider= mongoose.model('insuranceproviders', insuranceProviderSchema);

module.exports = insuranceProvider;

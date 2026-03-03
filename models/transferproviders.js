const mongoose = require('mongoose');

const schema = mongoose.Schema;

const transferProviderSchema = new schema({
    title: { type: String },
    payment_method: { type: String },
    salutation: { type: String },
    firstname: { type: String },
    surname: { type: String },
    phone: { type: String },
    cellphone: { type: String },
    fax: { type: String },
    email: { type: String },
    address: { type: String },
    city: { type: String },
    postal_code: { type: String },
    state: { type: String },
    country: { type: String },
    transfer_leaving_from: { type: [String] },
    transfer_taking_students_to: { type: [String] },
    offers_transfers: { type: String },
    transferleaving_from_accommodation_providers: { type: [String] },
    offers_transfer_to_all: { type: String },
    dropping_off_students: { type: [String] },
    account_holder: { type: String },
    account_number: { type: String },
    bank_code: { type: String },
    name_of_bank: { type: String },
    bank_address: { type: String },
    created_date: {
        type: Date,
        default: Date.now,
      },
      modified_date: {
        type: Date,
        default: Date.now,
      },
});

const transferProvider= mongoose.model('transferproviders', transferProviderSchema);

module.exports = transferProvider;

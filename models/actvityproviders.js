const mongoose = require('mongoose');

const schema = mongoose.Schema;

const ActivitiesProviderSchema = new schema({
    company: { type: String, required: true },
    surname: { type: String },
    first_name: { type: String },
    address_addon: { type: String },
    address: { type: String },
    city: { type: String },
    country: { type: String },
    phone: { type: String },
    telephone_private: { type: String },

    postal_code: { type: String },
    skype: { type: String },
    email: { type: String },
    homepage: { type: String },
    note: { type: String },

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

const activitiesProvider= mongoose.model('actvityproviders', ActivitiesProviderSchema);

module.exports = activitiesProvider;

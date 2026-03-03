const mongoose = require('mongoose');

const schema = mongoose.Schema;

const transferPriiceCostSchema = new schema({
    name: { type: String, required: true },
    price_package: { type: Boolean },
    cost_package: { type: Boolean },
    additional_transfer: { type: Boolean },
    valid_from: { type: String, required: true },
    valid_until: { type: String, required: true },
    currency: { type: String },
    cost_center: { type: String },
    price: { type: String },
    price_return_transfer: { type: String },
    price_period: { type: [String] },
    weekdays: { type: [String], required: true },

    transfer_locations_from: { type: [String] },
    accommodation_categories_from: { type: [String] },
    transfer_locations_to: { type: [String] },
    accommodation_categories_to: { type: [String] },

    templates: { type: [String] },

    
    created_date: {
        type: Date,
        default: Date.now,
      },
      modified_date: {
        type: Date,
        default: Date.now,
      },
});

const transferPriceCost= mongoose.model('transferpricecosts', transferPriiceCostSchema);

module.exports = transferPriceCost;

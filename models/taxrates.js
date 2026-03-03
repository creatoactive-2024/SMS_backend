const mongoose = require('mongoose');

const schema = mongoose.Schema;

const TaxRatesSchema = new schema({
    name: { type: String, required: true },
    key: { type: String },
    country: { type: String },
    cost_center:{ type: String },
    note_english: { type: String },
    note_portuguese: { type: String },
    note_spanish: { type: String },
    
          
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

const TaxRates= mongoose.model('taxrates', TaxRatesSchema);

module.exports = TaxRates;

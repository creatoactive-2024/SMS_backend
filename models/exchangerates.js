const mongoose = require('mongoose');

const ExchangeRateSchema = new mongoose.Schema({
    name: { type: String, required: true, maxlength: 500 },
    update_time: { type: String, maxlength: 50 },

});

const ExchangeRate = mongoose.model('exchangerates', ExchangeRateSchema);

module.exports = ExchangeRate;

const mongoose = require('mongoose');

const schema = mongoose.Schema;

const AdditionalFeesSchema = new schema({
    // name: { type: String, required: true },
    // key: { type: String },
    // country: { type: String },
    // cost_center:{ type: String },
    // note_english: { type: String },
    // note_portuguese: { type: String },
    // note_spanish: { type: String },
    
    title_english: { type: String, required: true },
    title_portuguese: { type: String },
    title_spanish: { type: String },
    type: { type: String },
    couses: { type: [String] },
    limited_quantity: { type: String },
    limited_availability: { type: String },
    calculation: { type: [String] },
    price_calculation: { type: [String] },
    depending_on_duration: { type: String },
    depending_on_age: { type: String },
    display_if_price_0: { type: String },
    date_of_booking: { type: [String] },
    cost_center_based_category: { type: String },
    cost_center: { type: String },
    


    created_date: {
        type: Date,
        default: Date.now,
       
      },
      modified_date: {
        type: Date,
        default: Date.now,
    
      },
});

const AdditionalFees= mongoose.model('additionalfees', AdditionalFeesSchema);

module.exports = AdditionalFees;

// title_english: values.title_english || null,
// title_portuguese: values.title_portuguese || null,
// title_spanish: values.title_spanish || null,
// type: values.type || null,
// couses: values.couses || null,
// limited_quantity: values.limited_quantity || null,
// limited_availability: values.limited_availability || null,
// calculation: values.calculation || null,
// price_calculation: values.price_calculation || null,
// depending_on_duration: values.depending_on_duration || null,
// depending_on_age: values.depending_on_age || null,
// display_if_price_0: values.display_if_price_0 || null,
// date_of_booking: values.date_of_booking || null,
// cost_center_based_category: values.cost_center_based_category || null,
// cost_center: values.cost_center || null,
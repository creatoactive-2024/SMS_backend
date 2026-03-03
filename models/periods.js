const mongoose = require("mongoose");

const schema = mongoose.Schema;

const PeriodsSchema = new schema({
  title_english: { type: String, required: true },
  title_portuguese: { type: String, required: true },
  title_spanish: { type: String, required: true },
  from: { type: Date, required: true },
  end: { type: Date, required: true },
  course_price_previous_year: { type: Date,},
  acc_price_previous_year: { type: Date },
  transfer_price_previous_year: { type: Date },
  insurance_price_previous_year: { type: Date },
  alternative_pricing: { type: String },
  courses_accommodation_transfer: { type: Boolean },
  insurance: { type: Boolean},
  activities: { type: Boolean },
  period_teacher_payments: { type: Boolean },
  period_transfer_payments: { type: Boolean },
  period_accomodation_payments: { type: Boolean},
  copy_from: { type: String },
  prices: { type: Boolean },
  costs: { type: Boolean},
  commissions: { type: Boolean},

  created_date: {
    type: Date,
    default: Date.now,
    
  },
  modified_date: {
    type: Date,
    default: Date.now,
   
  },
});

const Periods = mongoose.model("periods", PeriodsSchema);

module.exports = Periods;

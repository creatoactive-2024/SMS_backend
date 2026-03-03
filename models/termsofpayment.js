// const mongoose = require('mongoose');

// const termsOfPaymentSchema = new mongoose.Schema({
//   name: { type: String, required: true, maxlength: 500 },
//   note: { type: String, },
//   surcharge: { type: Number,},
//   type: { type: String,  maxlength: 500 },
//   calculation: { type: String,maxlength: 500 },
//   calculate_on: { type: String,  maxlength: 500 },
//   school_id: { type: Number, },
//   school_name: { type: String, maxlength: 500 },
//   created_date: { type: Date,},
//   modified_date: { type: Date,},
// });

// const TermsOfPayment = mongoose.model('termsofpayments', termsOfPaymentSchema);

// module.exports = TermsOfPayment;

// type1 due_date days1 symbol1 
//     type2 amount symbol2 due_date2 days2 symbol3
//     type3 due_date3 days3 symbol4 
//     type4 type5 presentation invoice_every due_date4 days4 symbol5 
//     additional_fee_with_first invoice_text_adjustable 




const mongoose = require('mongoose');

const termsOfPaymentSchema = new mongoose.Schema({
  school_id: { type: Number, },
  title: { type: String, required: true, maxlength: 500 },
  term_payment_id: { type: Number,},
  type: { type: String,  maxlength: 20 },
  due_date: { type: Number, },
  days: { type: String, maxlength: 20 },
   invoice_every: { type: String,  },
  additional_fee_with_first: { type: String,maxlength: 20 },
  note: { type: String, },
    surcharge: { type: Number,},
    amount: { type: String },
  presentation: { type: String },
  combine_first_with_second: { type: String },
  calculation: { type: String,maxlength: 500 },
    calculate_on: { type: String,  maxlength: 500 },
    merge_last_with_previous: { type: String },
  type1: { type: String },
  type2: { type: String },
  type3: { type: String },
  type4: { type: String },
  type5: { type: String },

  due_date: { type: String },
  due_date2: { type: String },
  due_date3: { type: String },
  due_date4: { type: String },

  days1: { type: String },
  days2: { type: String },
  days3: { type: String },
  days4: { type: String },

  symbol1: { type: String },
  symbol2: { type: String },
  symbol3: { type: String },
  symbol4: { type: String },
  symbol5: { type: String },
});

const TermsOfPayment = mongoose.model('termsofpayments', termsOfPaymentSchema);

module.exports = TermsOfPayment;

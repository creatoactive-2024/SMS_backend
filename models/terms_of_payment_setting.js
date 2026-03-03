const mongoose = require('mongoose');

const termsOfPaymentSettingSchema = new mongoose.Schema({
  school_id: { type: Number, required: true },
  school_name: { type: String, required: true, maxlength: 500 },
  term_payment_id: { type: Number, required: true },
  type: { type: String, required: true, maxlength: 20 },
  due_date: { type: Number, required: true },
  days: { type: String, required: true, maxlength: 20 },
  after: { type: String, required: true, maxlength: 500 },
  installation_type: { type: String, required: true, maxlength: 200 },
  invoice_every: { type: Number, required: true },
  Include_additional_fees: { type: String, required: true, maxlength: 20 },
  Combine_first_installment: { type: String, required: true, maxlength: 20 },
  Merge_last_instalment: { type: String, required: true, maxlength: 20 },
});

const TermsOfPaymentSetting = mongoose.model('termsofpaymentsetting', termsOfPaymentSettingSchema);

module.exports = TermsOfPaymentSetting;

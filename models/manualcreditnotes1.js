// agent school inbox pdf_template language type quantity amount currency subject_credit_note note number_range

const mongoose = require("mongoose");

const ManualCreditNote1Schema = new mongoose.Schema({
  agent: { type: String, required: true },
  school: { type: String },
  inbox: { type: String },
  pdf_template: { type: String },
  language: { type: String },
  type: { type: String },
  quantity: { type: String },
  amount: { type: String },
  currency: { type: String },
  note: { type: String },
  number_range: { type: String },
  subject_credit_note: { type: String },

  created_date: { type: Date, default: Date.now },
  modified_date: { type: Date, default: Date.now },
});

const ManualCreditNote1 = mongoose.model(
  "manualcreditnotes1",
  ManualCreditNote1Schema
);

module.exports = ManualCreditNote1;

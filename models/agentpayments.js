// agent date  amount1  amount2 amount3 fee_payment_currency method note

const mongoose = require("mongoose");

const schema = mongoose.Schema;

const AgentPaymentSchema = new schema({
    agent: { type: String, required: true },
    date: { type: Date },
    amount1: { type: String },
    amount2: { type: String },
    amount3: { type: String },
    fee_payment_currency: { type: String },
    method: { type: String },
    note: { type: String },


  created_date: {
    type: Date,
    default: Date.now,
  },
  modified_date: {
    type: Date,
    default: Date.now,
  },
});

const AgentPayment = mongoose.model("agentpayments", AgentPaymentSchema);

module.exports = AgentPayment;

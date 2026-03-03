const mongoose = require("mongoose");

const schema = mongoose.Schema;

const PaymentMethodSchema = new schema({
  title: { type: String, required: true },

  payment_method: { type: String,  },
  school: { type: [String], },
  pdf_template_for_students: { type: String, },
  pdf_template_for_agencies: { type: String, },
  refund_template_for_students: { type: String, },
  refund_template_for_agencies: { type: String, },
  pyout_template_for_agencies: { type: String, },
  template_agent_credit_note: { type: String, },

  created_date: {
    type: Date,
    default: Date.now,
   
  },
  modified_date: {
    type: Date,
    default: Date.now,
    
  },
});

const PaymentMethod = mongoose.model("paymentmethods", PaymentMethodSchema);

module.exports = PaymentMethod;

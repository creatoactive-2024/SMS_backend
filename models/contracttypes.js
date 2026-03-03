// title number contract_type used_for available_for_school


const mongoose = require("mongoose");

const ContractTypeSchema = new mongoose.Schema({
    title: {
    type: String,
    required: true,
  },

  number: {
    required: true,
    type: String,
  },

  contract_type: {
    type: String,
  },
  used_for: {
    type: String,
  },
  available_for_school: {
    type: String,
  },

 
  created_date: {
    type: Date,
    default: Date.now,
  },
  modified_date: {
    type: Date,
    default: Date.now,
  },
});

const ContractType = mongoose.model("contracttypes", ContractTypeSchema);

module.exports = ContractType;

// name surcharge url_xml course_date address_addon source_currency target_currency course divisor format 
//     child_element search_expression1 search_expression2 search_expression3 seperator reversal


    
const mongoose = require("mongoose");

const SourceSchema = new mongoose.Schema({
    name: {
    type: String,
    required: true,
  },

  surcharge: {
    type: String,
  },

  url_xml: {
    type: String,
  },
  start_counter: {
    type: String,
  },
  course_date: {
    type: String,
  },
  address_addon: {
    type: String,
  },
  source_currency: {
    type: String,
  },
  target_currency: {
    type: String,
  },
  course: {
    type: String,
  },
  divisor: {
    type: String,
  },
  format: {
    type: String,
  },
  child_element: {
    type: String,
  },
  search_expression1: {
    type: String,
  },
  search_expression2: {
    type: String,
  },
  search_expression3: {
    type: String,
  },
  seperator: {
    type: String,
  },
  reversal: {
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

const Source = mongoose.model("sourceadmins", SourceSchema);

module.exports = Source;
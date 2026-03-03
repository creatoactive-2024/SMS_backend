// token area ips parameters


const mongoose = require("mongoose");

const APITokenSchema = new mongoose.Schema({
    token: {
    type: String,
    required: true,
  },
  area: {
    type: [String],
    required: true,
  },
  ips: {
    type: String,
  },
  parameters: {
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

const APIToken = mongoose.model(
  "apitokens",
  APITokenSchema
);

module.exports = APIToken;

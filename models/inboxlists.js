
const mongoose = require("mongoose");

const InboxListSchema = new mongoose.Schema({
    name: {
    type: String,
    required: true,
  },

  active: {
    type: String,
  },

  contract_type: {
    type: String,
  },
  used_for: {
    type: String,
  },
  available_for_school: {
    type: [String],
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

const InboxList = mongoose.model("inboxlists", InboxListSchema);

module.exports = InboxList;

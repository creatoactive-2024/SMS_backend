
const mongoose = require("mongoose");

const EventControlSchema = new mongoose.Schema({
    title: {
    type: String,
    required: true,
  },

  event: {
    type: String,
    required: true,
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

const EventControl = mongoose.model("eventcontrols", EventControlSchema);

module.exports = EventControl;

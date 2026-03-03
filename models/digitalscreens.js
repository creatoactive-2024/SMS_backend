// name logo code css


const mongoose = require("mongoose");

const DigitalScreensSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  logo: {
    type: String,
  },
  code: {
    type: String,
    required: true,
  },
  css: {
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

const DigitalScreens = mongoose.model("digitalscreens", DigitalScreensSchema);

module.exports = DigitalScreens;

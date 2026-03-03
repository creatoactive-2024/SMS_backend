const mongoose = require('mongoose');

const colorCodeSchema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 500 },
  code: { type: String, required: true, maxlength: 500 },
  datetime: { type: Date,  },
  modified_date: { type: Date,  },
});

const ColorCode = mongoose.model('colorcodes', colorCodeSchema);

module.exports = ColorCode;

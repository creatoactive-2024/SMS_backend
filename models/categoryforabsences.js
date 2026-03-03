const mongoose = require("mongoose");

const CategoryForAbsenceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  code: {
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

const CategoryForAbsence = mongoose.model(
  "categoryforabsences",
  CategoryForAbsenceSchema
);

module.exports = CategoryForAbsence;

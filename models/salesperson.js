const mongoose = require('mongoose');

const salesPersonSchema = new mongoose.Schema({
  categoryId: { type: Number, required: true },
  categoryName: { type: String, required: true, maxlength: 500 },
  name: { type: String, required: true, maxlength: 500 },
  firstName: { type: String, required: true, maxlength: 500 },
  lastName: { type: String, required: true, maxlength: 500 },
  gender: { type: String, required: true, maxlength: 50 },
  dob: { type: Date, required: true },
});

const SalesPerson = mongoose.model('salesperson', salesPersonSchema);

module.exports = SalesPerson;

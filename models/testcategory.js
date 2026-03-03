const mongoose = require('mongoose');

const testCategorySchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 500 },
});

const TestCategory = mongoose.model('testcategory', testCategorySchema);

module.exports = TestCategory;

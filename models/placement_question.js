const mongoose = require('mongoose');

const placementQuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  inputType: { type: String, required: true, maxlength: 50 },
  testCategory: { type: String, required: true, maxlength: 500 },
  testCategoryId: { type: Number, required: true },
  optional: { type: String, required: true, maxlength: 20 },
});

const PlacementQuestion = mongoose.model('placementquestion', placementQuestionSchema);

module.exports = PlacementQuestion;

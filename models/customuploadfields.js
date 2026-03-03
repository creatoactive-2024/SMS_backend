const mongoose = require("mongoose");

const CustomUploadFieldsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  schools: {
    type: [String],
    required: true,
  },
  released_for_student_app: {
    type: Boolean,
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

const CustomUploadFields = mongoose.model("customuploadfields", CustomUploadFieldsSchema);

module.exports = CustomUploadFields;

// title category school_name language upload

const mongoose = require("mongoose");

const FileUploadsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
  },
  school_name: {
    type: [String],
    required: true,
  },
  language: {
    type: String,
    required: true,
  },
  upload: {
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

const FileUploads = mongoose.model("fileuploads", FileUploadsSchema);

module.exports = FileUploads;

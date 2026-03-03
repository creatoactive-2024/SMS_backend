// available_overviews type name_text_field display_list multilingualism mandatory specific_requirement 
//     max_characters error_message


    const mongoose = require("mongoose");

const CustomFieldsSchema = new mongoose.Schema({
   
    available_overviews: {
    type: String,
    required: true,
  },
  type: {
    type: String,
  },
  name_text_field: {
    type: String,
  },
  display_list: {
    type: Boolean,
  },
  multilingualism: {
    type: Boolean,
  },
  mandatory: {
    type: Boolean,
  },
  specific_requirement: {
    type: String,
  },
  max_characters: {
    type: String,
  },
  error_message: {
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

const CustomFields = mongoose.model(
  "customfields",
  CustomFieldsSchema
);

module.exports = CustomFields;

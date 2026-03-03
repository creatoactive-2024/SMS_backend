const mongoose = require('mongoose');

const AddTopicSchema = new mongoose.Schema({
  
    name_english: {
    type: String,
    required: true,
  },
  name_spanish: {
    type: String,
  },
  name_portuguese: {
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

const AddTopic = mongoose.model('addtopics', AddTopicSchema);

module.exports = AddTopic;

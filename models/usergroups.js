
const mongoose = require('mongoose');

const UserGroupSchema = new mongoose.Schema({
  
    title: {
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

const UserGroup = mongoose.model('usergroups', UserGroupSchema);

module.exports = UserGroup;

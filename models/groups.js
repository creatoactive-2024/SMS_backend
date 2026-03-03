const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 500 },
  datetime: { type: Date, required: true },
});

const Group = mongoose.model('Group', groupSchema);

module.exports = Group;

const mongoose = require('mongoose');

const agentlistSchema = new mongoose.Schema({
  
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  agencies: {
    type: [String],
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

const AgentList = mongoose.model('agentlists', agentlistSchema);

module.exports = AgentList;

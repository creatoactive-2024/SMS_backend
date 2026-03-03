const mongoose = require('mongoose');

const agentGroupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 500
  },
  datetime: {
    type: Date,
  },
  school_id: {
    type: Number,
  },
  school_name: {
    type: String,
    maxlength: 1000
  },
  created_date: {
    type: Date,
    default: Date.now
  },
  modified_date: {
    type: Date,
    default: Date.now
  }
});

agentGroupSchema.pre('save', function(next) {
  this.modified_date = new Date();
  next();
});

const AgentGroup = mongoose.model('AgentGroup', agentGroupSchema);

module.exports = AgentGroup;

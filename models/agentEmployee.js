const mongoose = require('mongoose');

const agentEmployeeSchema = new mongoose.Schema({
  agent_Id: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent', required: true },
  salutation: { type: String, required: true, maxlength: 50 },
  first_name: { type: String, required: true, maxlength: 500 },
  last_name: { type: String, required: true, maxlength: 500 },
  name: { type: String, maxlength: 500 },
});

// Middleware to set the 'name' field before each 'insert' operation
agentEmployeeSchema.pre('save', function (next) {
  this.name = `${this.salutation} ${this.first_name} ${this.last_name}`;
  next();
});

const AgentEmployee = mongoose.model('AgentEmployees', agentEmployeeSchema);

module.exports = AgentEmployee;

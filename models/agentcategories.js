const mongoose = require('mongoose');

const agentCategorySchema = new mongoose.Schema({
    name: { type: String,  },
    school_id: { type: Number, },
    school_name: { type: String, },
    created_date: { type: Date, default: Date.now },
    modified_date: { type: Date, default: Date.now }
  });
  

const AgentCategory = mongoose.model('agentcategories', agentCategorySchema);

module.exports = AgentCategory;

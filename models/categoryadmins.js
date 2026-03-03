
const mongoose = require('mongoose');

const CategoryAdminSchema = new mongoose.Schema({
  
    title: {
    type: String,
    required: true,
  },
  functions: {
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

const CategoryAdmin = mongoose.model('categoryadmins', CategoryAdminSchema);

module.exports = CategoryAdmin;

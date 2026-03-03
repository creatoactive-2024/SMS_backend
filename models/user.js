const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 500 },
  email: { type: String, required: true, maxlength: 500 },
  password: { type: String, required: true, maxlength: 500 },
   role: {
      type: String,
      enum: ['admin', 'employee', 'student'],
      default: 'student',
    },
  datetime: { type: Date, required: true },
});

const User = mongoose.model('user', userSchema);

module.exports = User;

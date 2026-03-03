// categories first_name surname gender dob email phone fax 
//     address zipcode city country state

    const mongoose = require('mongoose');

const OverviewAdminSchema = new mongoose.Schema({
  
    categories: {
    type: [String],
  },
  first_name: {
    type: String,
    required: true,
  },
  surname: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
  },
  dob: {
    type: Date,
  },

  email: {
    type: String,
  },
  phone: {
    type: String,
  },
  fax: {
    type: String,
  },
  address: {
    type: String,
  },
  zipcode: {
    type: String,
  },
  city: {
    type: String,
  },
  country: {
    type: String,
  },
  state: {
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

const OverviewAdmin = mongoose.model('overviewadmins', OverviewAdminSchema);

module.exports = OverviewAdmin;

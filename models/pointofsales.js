const mongoose = require('mongoose');

const PointOfSaleSchema = new mongoose.Schema({
  
    name: {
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

const PointOfSale = mongoose.model('pointofsales', PointOfSaleSchema);

module.exports = PointOfSale;

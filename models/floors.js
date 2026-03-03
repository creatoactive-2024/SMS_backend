const mongoose = require('mongoose');

const floorSchema = new mongoose.Schema({
  building_id: { type: Number },
  building_name: { type: String,  maxlength: 500 },
  floor_name: { type: String, required: true, maxlength: 500 },
});

const Floor = mongoose.model('Floor', floorSchema);

module.exports = Floor;

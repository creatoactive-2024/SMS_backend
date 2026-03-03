const mongoose = require("mongoose");

const HubspotMetaSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true }, // e.g., "lastAfterToken"
  value: { type: String }, // stores the last 'after' token
}, { timestamps: true });

module.exports = mongoose.model("HubspotMeta", HubspotMetaSchema);

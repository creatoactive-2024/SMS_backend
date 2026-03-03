const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema(
  {
    hubspotId: { type: String, required: true, unique: true },
    properties: { type: Object },
  },
  { timestamps: true }
);

// module.exports = mongoose.model("Contact", ContactSchema);
const hubspotcontacts = mongoose.model("Contact", ContactSchema);

module.exports = hubspotcontacts;
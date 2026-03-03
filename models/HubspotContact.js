// const mongoose = require('mongoose');

// const hubspotContactSchema = new mongoose.Schema(
//   {
//     hubspotId: { type: String, required: true, unique: true }, // maps to id from HubSpot
//     archived: { type: Boolean, default: false },
//     createdAt: { type: Date },
//     updatedAt: { type: Date },
//     properties: {
//       type: Map, // Use Map for dynamic HubSpot properties
//       of: mongoose.Schema.Types.Mixed,
//     },
//   },
//   { collection: "hubspot_contact" } // Explicit collection name
// );

// export const HubspotContact = mongoose.model(
//   "HubspotContact",
//   hubspotContactSchema
// );



// models/HubspotContact.js
const mongoose = require('mongoose');

const hubspotContactSchema = new mongoose.Schema(
  {
    hubspotId: { type: String, required: true, unique: true }, // maps to HubSpot id
    archived: { type: Boolean, default: false },
    createdAt: { type: Date },
    updatedAt: { type: Date },
    main_status: { type: String },
    properties: {
      type: Map, // dynamic HubSpot properties
      of: mongoose.Schema.Types.Mixed,
    },
  },
  { collection: "hubspot_contact" } // explicit collection name
);

const HubspotContact = mongoose.model("hubspot_contact", hubspotContactSchema);

module.exports = HubspotContact;

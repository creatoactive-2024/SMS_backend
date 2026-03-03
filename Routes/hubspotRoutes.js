const express = require("express");
const router = express.Router();
const { syncAllContacts, getContactsFromDB } = require("../controllers/getapi/hubspotController");

// Trigger HubSpot sync to MongoDB
router.post("/sync-contacts", syncAllContacts);

// Fetch contacts from MongoDB (for frontend)
router.get("/contacts", getContactsFromDB);

module.exports = router;





const axios = require("axios");
const Contact = require("../../models/Contact");

const HUBSPOT_TOKEN = process.env.HUBSPOT_API_KEY;

// Fetch all contact property names
const fetchAllPropertyNames = async () => {
  const res = await axios.get(
    "https://api.hubapi.com/properties/v2/contacts/properties",
    {
      headers: { Authorization: `Bearer ${HUBSPOT_TOKEN}` },
    }
  );
  return res.data.map((prop) => prop.name);
};

// POST: Fetch all contacts from HubSpot & save to MongoDB
const syncAllContacts = async (req, res) => {
  try {
    const ALL_PROPERTIES = await fetchAllPropertyNames();
    let after = undefined;
    let totalSaved = 0;

    do {
      const contactRes = await axios.post(
        "https://api.hubapi.com/crm/v3/objects/contacts/search",
        {
          filterGroups: [],
          sorts: ["-lastmodifieddate"],
          limit: 100, // HubSpot max per request
          after,
          properties: ALL_PROPERTIES,
        },
        {
          headers: {
            Authorization: `Bearer ${HUBSPOT_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );

      const contacts = contactRes.data.results.map((contact) => {
        const props = contact.properties || {};
        const normalizedProps = {};
        ALL_PROPERTIES.forEach((key) => {
          normalizedProps[key] = props.hasOwnProperty(key) ? props[key] : null;
        });
        return { hubspotId: contact.id, properties: normalizedProps };
      });

      // Save to MongoDB
      for (const c of contacts) {
        await Contact.findOneAndUpdate(
          { hubspotId: c.hubspotId },
          { $set: c },
          { upsert: true }
        );
        totalSaved++;
      }

      after = contactRes.data.paging?.next?.after;
      console.log(`Saved ${totalSaved} contacts so far...`);
    } while (after);

    res.status(200).json({ message: "All contacts synced!", totalSaved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error syncing contacts", error: err.message });
  }
};

// GET: Fetch contacts from MongoDB for frontend
const getContactsFromDB = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const contacts = await Contact.find().skip(skip).limit(limit);
    const total = await Contact.countDocuments();

    res.status(200).json({ contacts, total, page, limit });
  } catch (err) {
    res.status(500).json({ message: "Error fetching contacts", error: err.message });
  }
};

module.exports = { syncAllContacts, getContactsFromDB };

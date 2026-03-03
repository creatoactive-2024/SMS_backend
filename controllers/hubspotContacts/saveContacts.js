const Contact = require("../../models/Contact"); // import model

const getHubContacts = async (req, res) => {
  const limit = parseInt(req.query.limit) || 100;
  const after = req.query.after || undefined;

  try {
    // Step 1: Get all property names
    const ALL_PROPERTIES = await fetchAllPropertyNames();

    // Step 2: Use SEARCH API to fetch contacts
    const contactRes = await axios.post(
      "https://api.hubapi.com/crm/v3/objects/contacts/search",
      {
        filterGroups: [],
        sorts: ["-lastmodifieddate"],
        limit,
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

      return {
        hubspotId: contact.id,
        properties: normalizedProps,
      };
    });

    // 🔹 Step 3: Save to MongoDB
    for (const c of contacts) {
      await Contact.findOneAndUpdate(
        { hubspotId: c.hubspotId },
        { $set: c },
        { upsert: true, new: true }
      );
    }

    // Step 4: Get total count (for frontend pagination)
    const totalRes = await axios.post(
      "https://api.hubapi.com/crm/v3/objects/contacts/search",
      {
        filterGroups: [],
        sorts: [],
        limit: 1,
        properties: [],
      },
      {
        headers: {
          Authorization: `Bearer ${HUBSPOT_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    const total = totalRes.data.total || 0;

    res.status(200).json({
      message: "Contacts synced & stored in MongoDB ✅",
      contacts,
      paging: contactRes.data.paging?.next || null,
      total,
    });
  } catch (error) {
    console.error("HubSpot API Error:", error.response?.data || error.message);
    res.status(500).json({
      message: "Error fetching contacts from HubSpot",
      error: error.response?.data || error.message,
    });
  }
};

module.exports = {
  getHubContacts
};

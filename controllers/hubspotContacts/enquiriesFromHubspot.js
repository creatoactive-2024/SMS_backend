


const axios = require("axios");
const Contact = require("../../models/HubspotContact");
const HubspotMeta = require("../../models/HubspotMeta"); // for storing last 'after' token

const HUBSPOT_TOKEN = process.env.HUBSPOT_API_KEY;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Fetch all property names once
const fetchAllPropertyNames = async () => {
  console.log("📋 Fetching all HubSpot contact property names...");
  const res = await axios.get(
    "https://api.hubapi.com/properties/v2/contacts/properties",
    { headers: { Authorization: `Bearer ${HUBSPOT_TOKEN}` } }
  );
  return res.data.map((p) => p.name);
};

// Get last saved 'after' token to continue
const getLastAfterToken = async () => {
  const meta = await HubspotMeta.findOne({ key: "lastAfterToken" });
  return meta ? meta.value : undefined;
};

// Save last 'after' token
const saveLastAfterToken = async (after) => {
  await HubspotMeta.updateOne(
    { key: "lastAfterToken" },
    { $set: { value: after } },
    { upsert: true }
  );
};

// Main importer
const enquiriesFromHubspot = async (req, res) => {
  console.log("🚀 HubSpot import started...");
  let after = await getLastAfterToken(); // resume from last after token
  let totalSaved = 0;
  let page = 1;
  const BATCH_LIMIT = 100;
  const MAX_PER_CALL = 10000; // import next 10k per API call
  const MAX_RETRIES = 5;

  try {
    const ALL_PROPERTIES = await fetchAllPropertyNames();

    while (totalSaved < MAX_PER_CALL) {
      console.log(`📦 Fetching page ${page}...`);
      let retries = 0;

      while (retries < MAX_RETRIES) {
        try {
          const response = await axios.post(
            "https://api.hubapi.com/crm/v3/objects/contacts/search",
            {
              filterGroups: [],
              sorts: ["-lastmodifieddate"],
              limit: BATCH_LIMIT,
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

          const contacts = response.data.results || [];
          if (!contacts.length) {
            console.log("✅ No more contacts found.");
            return res.status(200).json({
              success: true,
              message: "HubSpot contacts imported successfully.",
              totalSaved,
            });
          }

          // Save batch
          for (const c of contacts) {
            const contactData = {
              hubspotId: c.id,
              archived: c.archived || false,
              createdAt: c.createdAt ? new Date(c.createdAt) : null,
              updatedAt: c.updatedAt ? new Date(c.updatedAt) : null,
              properties: c.properties || {},
            };

            await Contact.updateOne(
              { hubspotId: contactData.hubspotId },
              { $set: contactData },
              { upsert: true }
            );
          }

          totalSaved += contacts.length;
          console.log(`✅ Page ${page} saved — Total so far: ${totalSaved}`);

          // Save last 'after' token
          after = response.data.paging?.next?.after;
          await saveLastAfterToken(after);

          page++;
          await sleep(500); // avoid rate limit
          break; // success, break retry loop
        } catch (err) {
          retries++;
          console.warn(
            `⚠️ Request failed (attempt ${retries}/${MAX_RETRIES}):`,
            err.response?.data || err.message
          );
          if (retries >= MAX_RETRIES) throw err;
          await sleep(2000 * retries);
        }
      }

      if (!after) break; // No more pages
    }

    console.log(`🎉 Import batch completed — ${totalSaved} contacts saved.`);
    return res.status(200).json({
      success: true,
      message: `HubSpot contacts imported successfully — batch of ${totalSaved}.`,
      totalSaved,
    });
  } catch (error) {
    console.error("❌ Import failed:", error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to import HubSpot contacts.",
      error: error.response?.data || error.message,
    });
  }
};

module.exports = { enquiriesFromHubspot };

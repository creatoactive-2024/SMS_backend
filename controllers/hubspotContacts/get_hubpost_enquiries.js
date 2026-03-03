// // controllers/enquiryController.js
// const mongoose = require("mongoose");
// const HubspotContact = mongoose.model("hubspot_contact");

// getEnquiriesHubspot = async (req, res) => {
//   try {
//     const {
//       page = 1,
//       limit = 20,
//       search = "",
//       filters = {},
//       sortField = "createdAt",
//       sortOrder = "descend",
//     } = req.body;

//     const query = {};

//     // 🔍 Text Search (search across common fields)
//     if (search) {
//       const regex = new RegExp(search, "i");
//       query.$or = [
//         { firstname: regex },
//         { lastname: regex },
//         { email: regex },
//         { phone: regex },
//         { company: regex },
//       ];
//     }

//     // 🧩 Dynamic Filters (multiple key-value filters)
//     for (const [key, value] of Object.entries(filters)) {
//       if (value === undefined || value === null || value === "") continue;

//       // Handle range filters (e.g., date, numeric)
//       if (typeof value === "object" && (value.from || value.to)) {
//         query[key] = {};
//         if (value.from) query[key].$gte = new Date(value.from);
//         if (value.to) query[key].$lte = new Date(value.to);
//       } else {
//         // Normal string or boolean filter
//         query[key] = typeof value === "string" ? new RegExp(value, "i") : value;
//       }
//     }

//     // ⚙️ Sorting
//     const sort = { [sortField]: sortOrder === "ascend" ? 1 : -1 };

//     // 📊 Pagination
//     const skip = (Number(page) - 1) * Number(limit);

//     // 📈 Fetch data efficiently
//     const [data, total] = await Promise.all([
//       HubspotContact.find(query)
//         .sort(sort)
//         .skip(skip)
//         .limit(Number(limit))
//         .lean(),
//       HubspotContact.countDocuments(query),
//     ]);

//     res.status(200).json({
//       success: true,
//       page: Number(page),
//       limit: Number(limit),
//       total,
//       totalPages: Math.ceil(total / limit),
//       data,
//     });
//   } catch (error) {
//     console.error("Error fetching enquiries:", error);
//     res.status(500).json({ success: false, message: "Server Error" });
//   }
// };


// module.exports = { getEnquiriesHubspot };




// controllers/enquiryController.js
const HubspotContact = require("../../models/HubspotContact");

const getEnquiriesHubspot = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      search = "",
      filters = {},
      sortField = "properties.createdate",
      sortOrder = "descend",
    } = req.body;

    const query = {};

    // 🔍 Text search within "properties" keys
    if (search) {
      const regex = new RegExp(search, "i");
      query.$or = [
        { "properties.firstname": regex },
        { "properties.lastname": regex },
        { "properties.email": regex },
        { "properties.phone": regex },
        { "properties.company": regex },
      ];
    }

    // 🧩 Dynamic filters (handles multiple field/value pairs)
    for (const [key, value] of Object.entries(filters)) {
      if (value === undefined || value === null || value === "") continue;

      const path = `properties.${key}`;

      // Handle date or numeric range filters
      if (typeof value === "object" && (value.from || value.to)) {
        query[path] = {};
        if (value.from) query[path].$gte = new Date(value.from);
        if (value.to) query[path].$lte = new Date(value.to);
      } else {
        // Handle string/boolean/exact match
        query[path] = typeof value === "string" ? new RegExp(value, "i") : value;
      }
    }

    // ⚙️ Sorting
    const sort = { [sortField]: sortOrder === "ascend" ? 1 : -1 };

    // 📊 Pagination
    const skip = (Number(page) - 1) * Number(limit);

    // 📈 Query data efficiently
    const [data, total] = await Promise.all([
      HubspotContact.find(query)
        .sort(sort)
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      HubspotContact.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (error) {
    console.error("Error fetching Hubspot enquiries:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = { getEnquiriesHubspot };

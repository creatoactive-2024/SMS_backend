



// controllers/bookingController.js
const mongoose = require("mongoose");
const Booking = require("../../models/bookinghubspotdata"); // adjust path if needed
const { Parser } = require("json2csv");

// escape user input before using in RegExp
function escapeRegex(str = "") {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

exports.filterBookings = async (req, res) => {
  try {
    // normalize payload shapes:
    // { filters: {...}, search: { searchText: '', filters: {...} }, page, limit }
    const { filters = {}, search = {}, page = 1, limit = 50 } = req.body;
    const searchInner = search || {};
    const nestedFilters = searchInner.filters || {};

    const searchText = searchInner.searchText || req.body.searchText || "";
    const status = filters.status || nestedFilters.status || req.body.status || null;
    const course = filters.course || nestedFilters.course || req.body.course || null;
    const bookingDate = filters.bookingDate || nestedFilters.bookingDate || req.body.bookingDate || null; // expect [from, to]
    const checkinDate = filters.checkinDate || nestedFilters.checkinDate || req.body.checkinDate || null; // expect [from, to]
    const salesperson = filters.salesperson || nestedFilters.salesperson || req.body.salesperson || null; // expect array of ids or single id


    // 🔹 Additional filters
const courseDate = filters.courseDate || nestedFilters.courseDate || req.body.courseDate || null;
const paymentDate = filters.paymentDate || nestedFilters.paymentDate || req.body.paymentDate || null;
const invoiceNo = filters.invoiceNo || nestedFilters.invoiceNo || req.body.invoiceNo || null;
const amount = filters.amount || nestedFilters.amount || req.body.amount || null;
const paymentMethod = filters.paymentMethod || nestedFilters.paymentMethod || req.body.paymentMethod || null;



    const query = {};

    // Text search across multiple fields (escape user input)
    if (searchText && String(searchText).trim() !== "") {
      const esc = escapeRegex(searchText.trim());
      query.$or = [
        { firstname: { $regex: esc, $options: "i" } },
        { surname: { $regex: esc, $options: "i" } },
        { email: { $regex: esc, $options: "i" } },
        { phone: { $regex: esc, $options: "i" } },
        { studentid: { $regex: esc, $options: "i" } },
      ];
    }

    // Status — escaped exact-ish match (case-insensitive)
    if (status && String(status).trim() !== "") {
      const esc = escapeRegex(String(status).trim());
      // ^ and $ ensure we match whole string, but it's case-insensitive and escaped
      query.status = { $regex: `^${esc}$`, $options: "i" };
    }

    // Course — use partial (unanchored) case-insensitive match, escaped
    if (course && String(course).trim() !== "") {
      const esc = escapeRegex(String(course).trim());
      query.course = { $regex: esc, $options: "i" }; // partial & case-insensitive
    }

    // Booking date range (bookingdate)
    if (Array.isArray(bookingDate) && bookingDate.length === 2 && bookingDate[0] && bookingDate[1]) {
      query.bookingdate = {
        $gte: new Date(bookingDate[0]),
        $lte: new Date(bookingDate[1]),
      };
    }

    // Check-in date range (date_arrival)
    if (Array.isArray(checkinDate) && checkinDate.length === 2 && checkinDate[0] && checkinDate[1]) {
      query.date_arrival = {
        $gte: new Date(checkinDate[0]),
        $lte: new Date(checkinDate[1]),
      };
    }

    // Salesperson(s)
  // Salesperson(s)
if (salesperson) {
  if (Array.isArray(salesperson) && salesperson.length > 0) {
    const mapped = salesperson.map((s) => {
      const val = String(s).trim();
      if (mongoose.Types.ObjectId.isValid(val)) {
        return new mongoose.Types.ObjectId(val); // ✅ use "new"
      }
      return val;
    });
    query.salesperson = { $in: mapped };
  } else if (typeof salesperson === "string" && salesperson.trim() !== "") {
    const val = salesperson.trim();
    query.salesperson = mongoose.Types.ObjectId.isValid(val)
      ? new mongoose.Types.ObjectId(val) // ✅ use "new"
      : val;
  }
}




// 📅 Course date filter
if (Array.isArray(courseDate) && courseDate[0] && courseDate[1]) {
  query.date_arrival = {
    $gte: new Date(courseDate[0]),
    $lte: new Date(courseDate[1]),
  };
}

// 📅 Payment date filter
if (Array.isArray(paymentDate) && paymentDate[0] && paymentDate[1]) {
  query.payment_date = {
    $gte: new Date(paymentDate[0]),
    $lte: new Date(paymentDate[1]),
  };
}

// 💳 Invoice number filter
if (invoiceNo && String(invoiceNo).trim() !== "") {
  const esc = escapeRegex(String(invoiceNo).trim());
  query.payment_invoice_number = { $regex: esc, $options: "i" };
}

// 💰 Amount filter
// 💰 Amount filter (works for number or string)
if (amount != null && amount !== "") {
  const amt = Number(amount);
  if (!isNaN(amt)) {
    query.$or = query.$or || [];
    query.$or.push(
      { payment_amount: amt },       // match if stored as number
      { payment_amount: String(amt) } // match if stored as string
    );
  }
}


// 💳 Payment method filter
if (paymentMethod) {
  if (Array.isArray(paymentMethod) && paymentMethod.length > 0) {
    query.payment_method = { $in: paymentMethod };
  } else if (typeof paymentMethod === "string" && paymentMethod.trim() !== "") {
    query.payment_method = paymentMethod;
  }
}


    // debug log — inspect the final query in server logs (remove or comment out in production)
    console.log("filterBookings - final query:", JSON.stringify(query, null, 2));

    // Pagination
    const pg = Math.max(1, Number(page || 1));
    const lim = Math.max(1, Number(limit || 50));
    const skip = (pg - 1) * lim;

    const [data, total] = await Promise.all([
      Booking.find(query).skip(skip).limit(lim).lean(),
      Booking.countDocuments(query),
    ]);

    return res.status(200).json({
      success: true,
      page: pg,
      limit: lim,
      total,
      count: data.length,
      data,
    });
  } catch (err) {
    console.error("Error in filterBookings:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};


// EXPORT (CSV) — reuses same normalization and escaping
// exports.exportBookings = async (req, res) => {
//   try {
//     const { filters = {}, search = {} } = req.body;

//     // Ensure searchText is always a string
//     let searchText = "";
//     if (search && search.searchText != null) {
//       searchText = typeof search.searchText === "string" ? search.searchText : String(search.searchText);
//     } else if (req.body.searchText != null) {
//       searchText = typeof req.body.searchText === "string" ? req.body.searchText : String(req.body.searchText);
//     }

//     searchText = searchText.trim();

//     const nestedFilters = search.filters || {};
//     const status = filters.status || nestedFilters.status || req.body.status || null;
//     const course = filters.course || nestedFilters.course || req.body.course || null;
//     const bookingDate = filters.bookingDate || nestedFilters.bookingDate || req.body.bookingDate || null;
//     const checkinDate = filters.checkinDate || nestedFilters.checkinDate || req.body.checkinDate || null;
//     const salesperson = filters.salesperson || nestedFilters.salesperson || req.body.salesperson || null;

//     const query = {};

//     // Search text query
//     if (searchText !== "") {
//       const esc = escapeRegex(searchText);
//       query.$or = [
//         { firstname: { $regex: esc, $options: "i" } },
//         { surname: { $regex: esc, $options: "i" } },
//         { email: { $regex: esc, $options: "i" } },
//         { phone: { $regex: esc, $options: "i" } },
//         { studentid: { $regex: esc, $options: "i" } },
//       ];
//     }

//     // Status filter
//     if (status && String(status).trim() !== "") {
//       const esc = escapeRegex(String(status).trim());
//       query.status = { $regex: `^${esc}$`, $options: "i" };
//     }

//     // Course filter
//     if (course && String(course).trim() !== "") {
//       const esc = escapeRegex(String(course).trim());
//       query.course = { $regex: esc, $options: "i" };
//     }

//     // Booking date filter
//     if (Array.isArray(bookingDate) && bookingDate.length === 2 && bookingDate[0] && bookingDate[1]) {
//       query.bookingdate = { $gte: new Date(bookingDate[0]), $lte: new Date(bookingDate[1]) };
//     }

//     // Check-in date filter
//     if (Array.isArray(checkinDate) && checkinDate.length === 2 && checkinDate[0] && checkinDate[1]) {
//       query.date_arrival = { $gte: new Date(checkinDate[0]), $lte: new Date(checkinDate[1]) };
//     }

//     // Salesperson filter
//     if (salesperson) {
//       if (Array.isArray(salesperson) && salesperson.length > 0) {
//         const mapped = salesperson.map((s) =>
//           mongoose.Types.ObjectId.isValid(String(s)) ? mongoose.Types.ObjectId(String(s)) : s
//         );
//         query.salesperson = { $in: mapped };
//       } else if (typeof salesperson === "string" && salesperson.trim() !== "") {
//         const s = salesperson.trim();
//         query.salesperson = mongoose.Types.ObjectId.isValid(s) ? mongoose.Types.ObjectId(s) : s;
//       }
//     }

//     console.log("exportBookings - final query:", JSON.stringify(query, null, 2));

//     const docs = await Booking.find(query).lean();

//     if (!docs || docs.length === 0) {
//       return res.status(200).json({ success: true, message: "No data to export", data: [] });
//     }

//     const fields = [
//       "studentid",
//       "firstname",
//       "surname",
//       "email",
//       "phone",
//       "status",
//       "course",
//       "bookingdate",
//       "date_arrival",
//       "salesperson",
//     ];
//     const json2csvParser = new Parser({ fields });
//     const csv = json2csvParser.parse(docs);

//     res.header("Content-Type", "text/csv");
//     res.attachment("bookings_export.csv");
//     return res.send(csv);
//   } catch (err) {
//     console.error("Error in exportBookings:", err);
//     return res.status(500).json({ success: false, error: "Server error" });
//   }
// };





// exports.exportBookings = async (req, res) => {
//   try {
//     const { filters = {}, search = {} } = req.body;

//     let searchText = "";
//     if (search && search.searchText != null) {
//       searchText =
//         typeof search.searchText === "string"
//           ? search.searchText
//           : String(search.searchText);
//     } else if (req.body.searchText != null) {
//       searchText =
//         typeof req.body.searchText === "string"
//           ? req.body.searchText
//           : String(req.body.searchText);
//     }
//     searchText = searchText.trim();

//     const nestedFilters = search.filters || {};
//     const status =
//       filters.status || nestedFilters.status || req.body.status || null;
//     const course =
//       filters.course || nestedFilters.course || req.body.course || null;
//     const bookingDate =
//       filters.bookingDate ||
//       nestedFilters.bookingDate ||
//       req.body.bookingDate ||
//       null;
//     const checkinDate =
//       filters.checkinDate ||
//       nestedFilters.checkinDate ||
//       req.body.checkinDate ||
//       null;
//     const salesperson =
//       filters.salesperson ||
//       nestedFilters.salesperson ||
//       req.body.salesperson ||
//       null;

//     const query = {};

//     // 🔍 Search text query
//     if (searchText !== "") {
//       const esc = escapeRegex(searchText);
//       query.$or = [
//         { firstname: { $regex: esc, $options: "i" } },
//         { surname: { $regex: esc, $options: "i" } },
//         { email: { $regex: esc, $options: "i" } },
//         { phone: { $regex: esc, $options: "i" } },
//         { studentid: { $regex: esc, $options: "i" } },
//       ];
//     }

//     // 🎯 Status filter
//     if (status && String(status).trim() !== "") {
//       const esc = escapeRegex(String(status).trim());
//       query.status = { $regex: `^${esc}$`, $options: "i" };
//     }

//     // 🎯 Course filter
//     if (course && String(course).trim() !== "") {
//       const esc = escapeRegex(String(course).trim());
//       query.course = { $regex: esc, $options: "i" };
//     }

//     // 🎯 Booking date filter
//     if (
//       Array.isArray(bookingDate) &&
//       bookingDate.length === 2 &&
//       bookingDate[0] &&
//       bookingDate[1]
//     ) {
//       query.bookingdate = {
//         $gte: new Date(bookingDate[0]),
//         $lte: new Date(bookingDate[1]),
//       };
//     }

//     // 🎯 Check-in date filter
//     if (
//       Array.isArray(checkinDate) &&
//       checkinDate.length === 2 &&
//       checkinDate[0] &&
//       checkinDate[1]
//     ) {
//       query.date_arrival = {
//         $gte: new Date(checkinDate[0]),
//         $lte: new Date(checkinDate[1]),
//       };
//     }

//     // 🎯 Salesperson filter
//     if (salesperson) {
//       if (Array.isArray(salesperson) && salesperson.length > 0) {
//         const mapped = salesperson.map((s) => {
//           const val = String(s).trim();
//           if (mongoose.Types.ObjectId.isValid(val)) {
//             return new mongoose.Types.ObjectId(val);
//           }
//           return val;
//         });
//         query.salesperson = { $in: mapped };
//       } else if (typeof salesperson === "string" && salesperson.trim() !== "") {
//         const val = salesperson.trim();
//         query.salesperson = mongoose.Types.ObjectId.isValid(val)
//           ? new mongoose.Types.ObjectId(val)
//           : val;
//       }
//     }

//     console.log("exportBookings - final query:", JSON.stringify(query, null, 2));

//     const docs = await Booking.find(query).lean();

//     if (!docs || docs.length === 0) {
//       return res
//         .status(200)
//         .json({ success: true, message: "No data to export", data: [] });
//     }

//     // ✅ Get all keys dynamically from first document
//     const allFields = Object.keys(docs[0]);

//     const json2csvParser = new Parser({ fields: allFields });
//     const csv = json2csvParser.parse(docs);

//     res.header("Content-Type", "text/csv");
//     res.attachment("bookings_export.csv");
//     return res.send(csv);
//   } catch (err) {
//     console.error("Error in exportBookings:", err);
//     return res.status(500).json({ success: false, error: "Server error" });
//   }
// };


exports.exportBookings = async (req, res) => {
  try {
    const { filters = {}, search = {} } = req.body;

    let searchText = "";
    if (search && search.searchText != null) {
      searchText =
        typeof search.searchText === "string"
          ? search.searchText
          : String(search.searchText);
    } else if (req.body.searchText != null) {
      searchText =
        typeof req.body.searchText === "string"
          ? req.body.searchText
          : String(req.body.searchText);
    }
    searchText = searchText.trim();

    const nestedFilters = search.filters || {};
    const status = filters.status || nestedFilters.status || req.body.status || null;
    const course = filters.course || nestedFilters.course || req.body.course || null;
    const bookingDate = filters.bookingDate || nestedFilters.bookingDate || req.body.bookingDate || null;
    const checkinDate = filters.checkinDate || nestedFilters.checkinDate || req.body.checkinDate || null;
    const salesperson = filters.salesperson || nestedFilters.salesperson || req.body.salesperson || null;

    // 🔹 New filters
    const courseDate = filters.courseDate || nestedFilters.courseDate || req.body.courseDate || null;
    const paymentDate = filters.paymentDate || nestedFilters.paymentDate || req.body.paymentDate || null;
    const invoiceNo = filters.invoiceNo || nestedFilters.invoiceNo || req.body.invoiceNo || null;
    const amount = filters.amount || nestedFilters.amount || req.body.amount || null;
    const paymentMethod = filters.paymentMethod || nestedFilters.paymentMethod || req.body.paymentMethod || null;

    const query = {};

    // 🔍 Search text query
    if (searchText !== "") {
      const esc = escapeRegex(searchText);
      query.$or = [
        { firstname: { $regex: esc, $options: "i" } },
        { surname: { $regex: esc, $options: "i" } },
        { email: { $regex: esc, $options: "i" } },
        { phone: { $regex: esc, $options: "i" } },
        { studentid: { $regex: esc, $options: "i" } },
      ];
    }

    // 🎯 Status filter
    if (status && String(status).trim() !== "") {
      const esc = escapeRegex(String(status).trim());
      query.status = { $regex: `^${esc}$`, $options: "i" };
    }

    // 🎯 Course filter
    if (course && String(course).trim() !== "") {
      const esc = escapeRegex(String(course).trim());
      query.course = { $regex: esc, $options: "i" };
    }

    // 🎯 Booking date filter
    if (Array.isArray(bookingDate) && bookingDate.length === 2 && bookingDate[0] && bookingDate[1]) {
      query.bookingdate = { $gte: new Date(bookingDate[0]), $lte: new Date(bookingDate[1]) };
    }

    // 🎯 Check-in date filter
    if (Array.isArray(checkinDate) && checkinDate.length === 2 && checkinDate[0] && checkinDate[1]) {
      query.date_arrival = { $gte: new Date(checkinDate[0]), $lte: new Date(checkinDate[1]) };
    }

    // 🎯 Salesperson filter
    if (salesperson) {
      if (Array.isArray(salesperson) && salesperson.length > 0) {
        const mapped = salesperson.map((s) => {
          const val = String(s).trim();
          if (mongoose.Types.ObjectId.isValid(val)) return new mongoose.Types.ObjectId(val);
          return val;
        });
        query.salesperson = { $in: mapped };
      } else if (typeof salesperson === "string" && salesperson.trim() !== "") {
        const val = salesperson.trim();
        query.salesperson = mongoose.Types.ObjectId.isValid(val) ? new mongoose.Types.ObjectId(val) : val;
      }
    }

    // 📅 Course date filter
    if (Array.isArray(courseDate) && courseDate[0] && courseDate[1]) {
      query.date_arrival = { $gte: new Date(courseDate[0]), $lte: new Date(courseDate[1]) };
    }

    // 📅 Payment date filter
    if (Array.isArray(paymentDate) && paymentDate[0] && paymentDate[1]) {
      query.payment_date = { $gte: new Date(paymentDate[0]), $lte: new Date(paymentDate[1]) };
    }

    // 💳 Invoice number filter
    if (invoiceNo && String(invoiceNo).trim() !== "") {
      const esc = escapeRegex(String(invoiceNo).trim());
      query.payment_invoice_number = { $regex: esc, $options: "i" };
    }

    // 💰 Amount filter
   // 💰 Amount filter (works for number or string)
if (amount != null && amount !== "") {
  const amt = Number(amount);
  if (!isNaN(amt)) {
    query.$or = query.$or || [];
    query.$or.push(
      { payment_amount: amt },        // match if stored as number
      { payment_amount: String(amt) } // match if stored as string
    );
  }
}


    // 💳 Payment method filter
    if (paymentMethod) {
      if (Array.isArray(paymentMethod) && paymentMethod.length > 0) {
        query.payment_method = { $in: paymentMethod };
      } else if (typeof paymentMethod === "string" && paymentMethod.trim() !== "") {
        query.payment_method = paymentMethod;
      }
    }

    console.log("exportBookings - final query:", JSON.stringify(query, null, 2));

    const docs = await Booking.find(query).lean();

    if (!docs || docs.length === 0) {
      return res.status(200).json({ success: true, message: "No data to export", data: [] });
    }

    // ✅ Get all keys dynamically from first document
    const allFields = Object.keys(docs[0]);

    const json2csvParser = new Parser({ fields: allFields });
    const csv = json2csvParser.parse(docs);

    res.header("Content-Type", "text/csv");
    res.attachment("bookings_export.csv");
    return res.send(csv);
  } catch (err) {
    console.error("Error in exportBookings:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

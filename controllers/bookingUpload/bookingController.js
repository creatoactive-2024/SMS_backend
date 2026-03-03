// const Booking = require("../../models/bookinghubspotdata");

// // Upload Booking Files Controller
// const uploadBookingFiles = async (req, res) => {
//         console.log("Files received:", req.files); // DEBUG

//   try {
//     const { id } = req.params;

//     const passportFiles = (req.files["passport"] || []).map(f => ({
//       name: f.originalname,
//       url: f.path,
//     }));
//     const visaFiles = (req.files["visa"] || []).map(f => ({
//       name: f.originalname,
//       url: f.path,
//     }));
//     const otherDocs = (req.files["other_docs"] || []).map(f => ({
//       name: f.originalname,
//       url: f.path,
//     }));

//     const booking = await Booking.findByIdAndUpdate(
//       id,
//       {
//         $push: {
//           passport: { $each: passportFiles },
//           visa: { $each: visaFiles },
//           other_docs: { $each: otherDocs },
//         },
//       },
//       { new: true }
//     );

//     res.json({ success: true, booking });
//   } catch (err) {
//     console.error("Upload error:", err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// };

// module.exports = { uploadBookingFiles };


const Booking = require("../../models/bookinghubspotdata");
const fs = require("fs");

const uploadBookingFiles = async (req, res) => {
  try {
    const { id } = req.params;

    let removedFiles = {};
    if (req.body.removedFiles) {
      try {
        removedFiles = JSON.parse(req.body.removedFiles);
      } catch (e) {
        removedFiles = {};
      }
    }

    console.log("Removed files:", removedFiles);
    console.log("Files received:", req.files);

    // Find booking
    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ success: false, error: "Booking not found" });

    // 1️⃣ Handle deletions in DB & optional filesystem
    const removeFileFromDBAndFS = (field) => {
      removedFiles[field]?.forEach((fileId) => {
        const fileIndex = booking[field].findIndex(f => f._id.toString() === fileId);
        if (fileIndex > -1) {
          const file = booking[field][fileIndex];
          // Remove physical file (optional)
          fs.unlink(file.url, (err) => { if(err) console.error(err); });
          // Remove from array
          booking[field].splice(fileIndex, 1);
        }
      });
    };
    ['passport', 'visa', 'other_docs'].forEach(removeFileFromDBAndFS);

    // 2️⃣ Add new files
    const appendFiles = (field) => (req.files[field] || []).map(f => ({ name: f.originalname, url: f.path }));
    booking.passport.push(...appendFiles('passport'));
    booking.visa.push(...appendFiles('visa'));
    booking.other_docs.push(...appendFiles('other_docs'));

    await booking.save();

    res.status(200).json({ success: true, booking });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = { uploadBookingFiles };

const BookingHubspotData = require("../../models/bookinghubspotdata");

// GET + UPDATE Convert to ACTIVE
// GET /api/booking/convert-to-active/:id?confirm=true|false

// exports.convertToActive = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const confirm = req.query.confirm === "true";

//     const record = await BookingHubspotData.findById(id);

//     if (!record) {
//       return res.status(404).json({ message: "Record not found" });
//     }

//     // Return payment scheme for modal display (first request)
//     if (!confirm) {
//       return res.json({
//         payment_scheme: record.payment_scheme,
//         firstname: record.firstname,
//         surname: record.surname,
//         status: record.student_status
//       });
//     }

//     // Prevent convert when not full prepaid
//     if (record.payment_scheme !== "full prepaid") {
//       return res.status(400).json({
//         message: "Only FULL PREPAID bookings can be activated"
//       });
//     }

//     // Convert booking status
//     record.student_status = "Active";
//     record.status = "Active – currently attending the course.",
//     await record.save();

//     res.json({
//       message: "Student successfully converted to Active"
//     });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

exports.convertToActive = async (req, res) => {
  try {
    const { id } = req.params;
    const confirm = req.query.confirm === "true";

    const record = await BookingHubspotData.findById(id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    // Return payment scheme for modal display (first request)
    if (!confirm) {
      return res.json({
        payment_scheme: record.payment_scheme,
        firstname: record.firstname,
        surname: record.surname,
        status: record.student_status
      });
    }

    // ✅ Modified condition
    if (record.payment_scheme !== "full prepaid") {

      // allow partial prepaid and postpaid with warning
      if (
        record.payment_scheme === "partial prepaid" ||
        record.payment_scheme === "postpaid"
      ) {
        record.student_status = "Active";
        record.status = "Active – currently attending the course.";
        await record.save();

        return res.json({
          message: "Student converted to Active",
          warning:
            "This student is not FULL PREPAID. Please ensure payment is completed."
        });
      }

      // block other payment schemes
      return res.status(400).json({
        message: "This payment scheme cannot be activated"
      });
    }

    // full prepaid normal convert
    record.student_status = "Active";
    record.status = "Active – currently attending the course.";
    await record.save();

    res.json({
      message: "Student successfully converted to Active"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

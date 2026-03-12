// const HubspotContact = require("../../models/HubspotContact");
// const Booking = require("../../models/bookinghubspotdata");

// exports.convertEnquiryToBooking = async (req, res) => {
//   try {
//     const enquiryId = req.params.id;

//     // 1️⃣ Fetch enquiry
//     const enquiry = await HubspotContact.findById(enquiryId);
//     if (!enquiry) {
//       return res.status(404).json({ success: false, message: "Enquiry not found" });
//     }

//     // 2️⃣ Check if already converted
//     if (enquiry.properties.get("converted_to_booking")) {
//       return res.status(400).json({ success: false, message: "Already converted" });
//     }

//     // 3️⃣ Extract HubSpot properties safely
//     const p = enquiry.properties;

//     // 4️⃣ Map HubSpot fields to Booking fields
//     const bookingData = {
//       studentid: enquiry._id.toString(),
//       salesperson: p.get("aircall_contact_owner_email") || "Unknown",
//       lead: "B2C",
//       firstname: p.get("firstname") || "",
//       surname: p.get("lastname") || "",
//       phone: p.get("hs_calculated_phone_number") || "",
//       email: p.get("email") || "",
//       gender: p.get("gender") || "Male",
//       nationality: p.get("country") || "",
//       country_birth: p.get("country") || "",
//       country_residence: p.get("country") || "",
//       mother_tongue: "English",

//       // Address — default or mapped fields
//       address_address: p.get("address") || "",
//       address_zipcode: p.get("cb_billing_zip") || "",
//       address_city: p.get("cb_billing_city") || "",
//       address_state: p.get("cb_billing_state") || "",
//       address_country: p.get("cb_billing_country") || "",
//       billing_address: p.get("cb_billing_address") || "",
//       billing_zipcode: p.get("cb_billing_zip") || "",
//       billing_city: p.get("cb_billing_city") || "",
//       billing_state: p.get("cb_billing_state") || "",
//       billing_country: p.get("cb_billing_country") || "",

//       bookingdate: new Date(),
//       online_medical_health: "No info",
//       studyEnglishReason: p.get("english_motivation") || "Learning English",
//       student_status: "Active",

//       // Course details (map if exists)
//       course: p.get("booked_cource") || "",
//       category: p.get("course_type") || "",
//       no_of_weeks: parseInt(p.get("how_many_weeks_are_you_interested_in_") || 4),
//       course_from_date: p.get("est_course_start_date") ? new Date(p.get("est_course_start_date")) : null,

//       hubspot_id: enquiry.hubspotId,
//       enquiry_id: enquiry._id,
//       booking_stage: "Confirmed",
//       source: "HubSpot",
//       student_status: "Active",
//       is_active: true,
//     };

//     // 5️⃣ Save Booking
//     const booking = await Booking.create(bookingData);

//     // 6️⃣ Mark Enquiry as converted
//     enquiry.properties.set("converted_to_booking", true);
//     await enquiry.save();

//     res.json({ success: true, booking });
//   } catch (error) {
//     console.error("Conversion error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };



const HubspotContact = require("../../models/HubspotContact");
const Booking = require("../../models/bookinghubspotdata");
const Provisional = require("../../models/provisional");

const generateStudentId = require("../hubspotContacts/generateStudentId");

exports.convertEnquiryToBooking = async (req, res) => {
  try {
    const enquiryId = req.params.id;

    const enquiry = await HubspotContact.findById(enquiryId);
    if (!enquiry) {
      return res.status(404).json({ success: false, message: "Enquiry not found" });
    }

    if (enquiry.properties.get("converted_to_booking")) {
      return res.status(400).json({ success: false, message: "Already converted" });
    }

    // ✅ CREATE STUDENT ID ONCE
    const studentId = await generateStudentId();
console.log("STUDENT ID GENERATED:", studentId);

    const p = enquiry.properties;

    const bookingData = {
      studentid: studentId, // ✅ REAL STUDENT ID
      firstname: p.get("firstname") || "",
      surname: p.get("lastname") || "",
      phone: p.get("hs_calculated_phone_number") || "",
      email: p.get("email") || "",
      nationality: p.get("country") || "",
      bookingdate: new Date(),

      course: p.get("booked_cource") || "",
      category: p.get("course_type") || "",
      no_of_weeks: parseInt(p.get("how_many_weeks_are_you_interested_in_") || 4),

      hubspot_id: enquiry.hubspotId,
      enquiry_id: enquiry._id,

      booking_stage: "Confirmed",
      student_status: "Enrolled",
      status : "Enrolled – confirmed course participation, not started yet.",
      source: "HubSpot",
      is_active: true,
    };

    const booking = await Booking.create(bookingData);

    enquiry.properties.set("converted_to_booking", true);
    enquiry.properties.set("main_status", "Converted");
    await enquiry.save();

    res.json({ success: true, booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};



// exports.convertEnquiryToBooking = async (req, res) => {
//   try {
//     const enquiryId = req.params.id;

//     // 1️⃣ Fetch enquiry
//     const enquiry = await HubspotContact.findById(enquiryId);
//     if (!enquiry) {
//       return res.status(404).json({ success: false, message: "Enquiry not found" });
//     }

//     // 2️⃣ Check if already converted
//     if (enquiry.properties.get("converted_to_booking")) {
//       return res.status(400).json({ success: false, message: "Already converted" });
//     }

//     // 3️⃣ Extract HubSpot properties safely
//     const p = enquiry.properties;

//     // 4️⃣ Map HubSpot fields to Booking fields
//     const bookingData = {
//       studentid: enquiry._id.toString(),
//       salesperson: p.get("aircall_contact_owner_email") || "Unknown",
//       lead: "B2C",
//       firstname: p.get("firstname") || "",
//       surname: p.get("lastname") || "",
//       phone: p.get("hs_calculated_phone_number") || "",
//       email: p.get("email") || "",
//       gender: p.get("gender") || "Male",
//       nationality: p.get("country") || "",
//       country_birth: p.get("country") || "",
//       country_residence: p.get("country") || "",
//       mother_tongue: "English",

//       // Address — default or mapped fields
//       address_address: p.get("address") || "",
//       address_zipcode: p.get("cb_billing_zip") || "",
//       address_city: p.get("cb_billing_city") || "",
//       address_state: p.get("cb_billing_state") || "",
//       address_country: p.get("cb_billing_country") || "",
//       billing_address: p.get("cb_billing_address") || "",
//       billing_zipcode: p.get("cb_billing_zip") || "",
//       billing_city: p.get("cb_billing_city") || "",
//       billing_state: p.get("cb_billing_state") || "",
//       billing_country: p.get("cb_billing_country") || "",

//       bookingdate: new Date(),
//       online_medical_health: "No info",
//       studyEnglishReason: p.get("english_motivation") || "Learning English",
//       student_status: "Active",

//       // Course details (map if exists)
//       course: p.get("booked_cource") || "",
//       category: p.get("course_type") || "",
//       no_of_weeks: parseInt(p.get("how_many_weeks_are_you_interested_in_") || 4),
//       course_from_date: p.get("est_course_start_date") ? new Date(p.get("est_course_start_date")) : null,

//       hubspot_id: enquiry.hubspotId,
//       enquiry_id: enquiry._id,
//       booking_stage: "Confirmed",
//       source: "HubSpot",
//       student_status: "Enrolled",
//       is_active: true,
//     };

//     // 5️⃣ Save Booking
//     const booking = await Booking.create(bookingData);

//     // 6️⃣ Mark Enquiry as converted + update main_status
//     enquiry.properties.set("converted_to_booking", true);
//     enquiry.properties.set("main_status", "Converted"); // ✅ Added line
//     await enquiry.save();

//     res.json({ success: true, booking });
//   } catch (error) {
//     console.error("Conversion error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };


exports.convertEnquiryToProvisional = async (req, res) => {
  try {
    const enquiryId = req.params.id;

    // 1️⃣ Fetch enquiry from HubspotContact (NOT Provisional)
    const enquiry = await HubspotContact.findById(enquiryId);
    if (!enquiry) {
      return res.status(404).json({ success: false, message: "Enquiry not found" });
    }

    // 2️⃣ Check if already converted
    if (enquiry.properties.get("converted_to_provisional")) {
      return res.status(400).json({
        success: false,
        message: "Already converted to provisional",
      });
    }


     // ✅ CREATE STUDENT ID ONCE
    const studentId = await generateStudentId();
console.log("STUDENT ID GENERATED:", studentId);
    const p = enquiry.properties;

    // 3️⃣ Map data
    const provisionalData = {
       studentid: studentId, 
      salesperson: p.get("aircall_contact_owner_email") || "Unknown",
      lead: "B2C",
      firstname: p.get("firstname") || "",
      surname: p.get("lastname") || "",
      phone: p.get("hs_calculated_phone_number") || "",
      email: p.get("email") || "",
      gender: p.get("gender") || "Male",
      nationality: p.get("country") || "",
      country_birth: p.get("country") || "",
      country_residence: p.get("country") || "",
      mother_tongue: "English",

      address_address: p.get("address") || "",
      address_zipcode: p.get("cb_billing_zip") || "",
      address_city: p.get("cb_billing_city") || "",
      address_state: p.get("cb_billing_state") || "",
      address_country: p.get("cb_billing_country") || "",

      bookingdate: new Date(),
      studyEnglishReason: p.get("english_motivation") || "Learning English",

      course: p.get("booked_cource") || "",
      category: p.get("course_type") || "",
      no_of_weeks: parseInt(p.get("how_many_weeks_are_you_interested_in_") || 4),
      course_from_date: p.get("est_course_start_date")
        ? new Date(p.get("est_course_start_date"))
        : null,

      hubspot_id: enquiry.hubspotId,
      enquiry_id: enquiry._id,

      booking_stage: "Provisional",
      student_status: "Provisional",
      is_active: false,
      source: "HubSpot",
    };

    // 4️⃣ Save Provisional
    const provisional = await Provisional.create(provisionalData);

    // 5️⃣ Mark enquiry
    enquiry.properties.set("converted_to_provisional", true);
    enquiry.properties.set("main_status", "Provisional");
    await enquiry.save();

    res.json({ success: true, provisional });
  } catch (error) {
    console.error("Conversion error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

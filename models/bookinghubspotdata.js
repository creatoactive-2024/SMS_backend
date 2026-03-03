const mongoose = require('mongoose');
// import mongoose from "mongoose";

const EmergencyContactSchema = new mongoose.Schema({
  further_type: { type: String, enum: ["partner", "parent", "others"],  },
  further_firstname: { type: String, trim: true },
  further_surname: { type: String, trim: true },
  further_phone: { type: String,  match: /^[0-9]{7,15}$/ },
  further_email: { type: String,  lowercase: true, match: /.+\@.+\..+/ },
});

const BookingSchema = new mongoose.Schema(
  {
    // 🔹 Personal Details
    studentid: { type: String, required: true },
    salesperson: { type: String,  },
    lead: { type: String, enum: ["B2B", "B2C"], },
    firstname: { type: String,  trim: true },
    surname: { type: String,trim: true },
phone: { type: String, required: true, match: /^\+?[0-9]{7,15}$/ },
    email: { type: String, lowercase: true, match: /.+\@.+\..+/ },
    gender: { type: String, enum: ["Male", "Female", "Non-binary"],  },
    dob: { type: Date,  },
    nationality: { type: String,  },
    country_birth: { type: String,  },
    country_residence: { type: String,  },
    mother_tongue: { type: String, },

    // 🔹 Address Details (all fields explicitly stored)
    address_address: { type: String,trim: true },
    address_zipcode: { type: String,  uppercase: true },
    address_city: { type: String, trim: true },
    address_state: { type: String,  trim: true },
    address_country: { type: String, },

    // 🔹 Billing Address (all fields explicitly stored)
    billing_address: { type: String,  trim: true },
    billing_zipcode: { type: String,  uppercase: true },
    billing_city: { type: String, trim: true },
    billing_state: { type: String,  trim: true },
    billing_country: { type: String,  },

    // 🔹 Emergency Contacts (array of objects)
    formGroups: { type: [EmergencyContactSchema], default: [] },

    // 🔹 Booking Data
    bookingdate: { type: Date },
    online_medical_health: { type: String },
    studyEnglishReason: { type: String},
    date_arrival: { type: Date }, // check-in optional
    status: {
      type: String,
      enum: [
        "New – just added, no contact yet.",
        "In Progress – communication in progress.",
        "Trial Scheduled – a trial lesson is scheduled.",
        "Trial Completed – trial done, decision pending.",
        "Enrolled – confirmed course participation, not started yet.",
        "Active – currently attending the course.",
        "Paused – temporarily on hold (e.g. vacation).",
        "Completed – finished the course successfully.",
        "Declined / Not Enrolled – decided not to join.",
        "Lost – inactive, no response.",
        "Deleted – removed manually or by mistake.",
      ],
      
    },
  // 🔹 Course Selection
    category: { type: String,  }, // courseCategory.label
    course: { type: String,  },   // courses.label
    level: { type: String, },    // courseLevel.label
    season: {type: String},

    lesson_per_week: {type: Number},
    // 🔹 Course Details
    days_per_week: { type: Number, min: 3, max: 5,  },
    hours_per_week: { type: Number, min: 1, max: 50, },
    no_of_weeks: { type: Number, min: 1, max: 44, },
    trial: { type: Boolean, default: false },

    // 🔹 Course Dates
    course_from_date: { type: Date,  },
    course_to_date: { type: Date,  },
  
    // 🔹 Accommodation
    accommodation: { type: String,  }, 
    room: { type: String,  }, 
    board: { type: String,  },

    // 🔹 Accommodation Duration
    accommodation_from_date: { type: Date,  },
    accommodation_to_date: { type: Date, },
  no_of_weeks_accommodation: { type: Number, min: 1, max: 44, },
    
    // 🔹 Visa & Passport Info
    student_visa: { type: Boolean, default: false }, 
    id: { type: String,  },
    mail_number: { type: String,  },
    passport_number: { type: String, },
    passport_from: { type: Date,  },
    passport_until: { type: Date,  },
    visa_from: { type: Date,  },
    visa_until: { type: Date,  },
    visa_status: { type: String, enum: ["no visa", "visa"],  },
    visa_type: {
      type: String,
      enum: ["Family Visa", "Short Term Student Visa", "Standard Visitor Visa", "Tier 4"],
      
    },



 // 🔹 Payment tab
 payment_date: { type: Date,  },
payment_method: { type: String,  },
payment_paid_by: { type: String, },
payment_comment: { type: String,  },
payment_invoice_number: { type: String,  },
payment_currency: { type: String,  },
payment_amount: { type: String,  },
payment_purpose: { type: String,  },
payment_scheme:{ type: String,  },

   hubspot_id: { type: String }, // store original HubSpot contact ID
enquiry_id: { type: mongoose.Schema.Types.ObjectId, ref: "Enquiry" }, // link to enquiry in your DB
booking_stage: {
  type: String,
  enum: [
    "Enquiry",
    "Provisional",
    "Confirmed",
    "To Be Classed",
    "Scheduled",
    "Completed"
  ],
  default: "Enquiry",
},
class_id: { type: mongoose.Schema.Types.ObjectId, ref: "Class" }, // assigned class
notes: { type: String, trim: true },

// 🔹 New fields below
source: {
  type: String,
  enum: ["HubSpot", "Manual", "Website", "Other"],
  default: "Manual",
  required: true,
},

is_active: {
  type: Boolean,
  default: true,
},

student_status: {
  type: String,
  // enum: ["Active", "Inactive"],
  default: "Enrolled",
},

classed: {
  type: String,
  },
    
    // 🔹 New Document Upload Fields
    passport: [
      {
        name: { type: String }, // file name
        url: { type: String },  // file storage path or S3/Cloudinary link
        uploadedAt: { type: Date, default: Date.now }
      }
    ],
    visa: [
      {
        name: { type: String },
        url: { type: String },
        uploadedAt: { type: Date, default: Date.now }
      }
    ],
    other_docs: [
      {
        name: { type: String },
        url: { type: String },
        uploadedAt: { type: Date, default: Date.now }
      }
    ],
  },

  
  { timestamps: true }
);

const Booking = mongoose.model('Bookinghubspotdata', BookingSchema);

module.exports = Booking;
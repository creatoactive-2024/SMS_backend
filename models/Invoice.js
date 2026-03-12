// const mongoose = require("mongoose");

// const invoiceSchema = new mongoose.Schema(
// {
//  studentId:
//  {
//   type: mongoose.Schema.Types.ObjectId,
//   ref: "Student",
//   required: true
//  },

//  seasonSnapshot:
//  {
//   seasonId: mongoose.Schema.Types.ObjectId,
//   name: String,
//   startDate: Date,
//   endDate: Date
//  },

//  courseSnapshot:
//  {
//   courseId: mongoose.Schema.Types.ObjectId,
//   courseName: String,
//   pricingUnit: String,
//   duration: Number
//  },

//  pricingSnapshot:
//  {
//   unitPrice: Number,
//   pricingUnit: String,
//   units: Number
//  },

//  discountSnapshot:
//  {
//   discountId: mongoose.Schema.Types.ObjectId,
//   type: String,
//   value: Number,
//   amount: Number
//  },

//  subtotal: Number,

//  discountAmount: Number,

//  total: Number,

//  totalPaid:
//  {
//   type: Number,
//   default: 0
//  },

//  remaining:
//  {
//   type: Number
//  },

//  status:
//  {
//   type: String,
//   enum: ["UNPAID", "PARTIAL", "PAID"],
//   default: "UNPAID"
//  }
// },
// {
//  timestamps: true
// }
// );

// module.exports = mongoose.model("Invoice", invoiceSchema);


const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({

  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "students",
    required: true
  },

  courseSnapshot: {
    courseId: mongoose.Schema.Types.ObjectId,
    courseName: String,
    level: String,
    seasonId: mongoose.Schema.Types.ObjectId,
    seasonName: String
  },

  pricingSnapshot: {
    pricingUnit: String,
    pricePerUnit: Number,
    weeks: Number,
    daysPerWeek: Number,
    hoursPerWeek: Number,
    lessonsPerWeek: Number
  },

  discountSnapshot: {
    discountId: mongoose.Schema.Types.ObjectId,
    discountName: String,
    discountType: String, // percentage or fixed
    discountValue: Number,
    discountAmountApplied: Number
  },

  amounts: {
    subtotal: Number,
    discountAmount: Number,
    total: Number
  },

  paymentScheme: {
    type: String,
    enum: ["full_prepaid","partial_prepaid","postpaid"],
    default: null
  },

  status: {
    type: String,
    enum: ["draft","finalized"],
    default: "draft"
  },

  invoiceNumber: String,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Invoice", invoiceSchema);
const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
{
 studentId:
 {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Student",
  required: true
 },

 seasonSnapshot:
 {
  seasonId: mongoose.Schema.Types.ObjectId,
  name: String,
  startDate: Date,
  endDate: Date
 },

 courseSnapshot:
 {
  courseId: mongoose.Schema.Types.ObjectId,
  courseName: String,
  pricingUnit: String,
  duration: Number
 },

 pricingSnapshot:
 {
  unitPrice: Number,
  pricingUnit: String,
  units: Number
 },

 discountSnapshot:
 {
  discountId: mongoose.Schema.Types.ObjectId,
  type: String,
  value: Number,
  amount: Number
 },

 subtotal: Number,

 discountAmount: Number,

 total: Number,

 totalPaid:
 {
  type: Number,
  default: 0
 },

 remaining:
 {
  type: Number
 },

 status:
 {
  type: String,
  enum: ["UNPAID", "PARTIAL", "PAID"],
  default: "UNPAID"
 }
},
{
 timestamps: true
}
);

module.exports = mongoose.model("Invoice", invoiceSchema);

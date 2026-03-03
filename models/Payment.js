const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
{
 invoiceId:
 {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Invoice",
  required: true
 },

 studentId:
 {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Student"
 },

 amount:
 {
  type: Number,
  required: true
 },

 paymentDate:
 {
  type: Date,
  default: Date.now
 },

 method:
 {
  type: String,
  enum: ["CASH", "CARD", "BANK", "ONLINE"]
 },

 note: String
},
{
 timestamps: true
}
);

module.exports = mongoose.model("Payment", paymentSchema);

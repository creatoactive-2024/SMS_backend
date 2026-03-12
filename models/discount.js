const mongoose = require("mongoose");

const discountSchema = new mongoose.Schema(
  {
      name: {
      type: String,
      required: true,
      trim: true
    },
    seasonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PricingSeason",
      required: true,
    },
    courseIds: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "course"
  }
],
    discountType: {
      type: String,
      enum: ["percentage", "fixed"],
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
    validFrom: {
      type: Date,
      required: true,
    },
    validTo: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Discount", discountSchema);

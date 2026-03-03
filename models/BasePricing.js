

// const mongoose = require("mongoose");
// const basePricingSchema = new mongoose.Schema({
//   courseId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Course",
//     required: true
//   },
//   weekFrom: {
//     type: Number,
//     required: true
//   },
//   weekTo: {
//     type: Number,
//     required: true
//   },
//   weekLabel: {
//     type: String,
//     required: true
//   },
//   pricePerWeek: {
//     type: Number,
//     required: true
//   }
// });
// module.exports = mongoose.model("BasePricing", basePricingSchema);




const mongoose = require("mongoose");

const pricingSchema = new mongoose.Schema(
  {
    seasonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PricingSeason",
      required: true,
    },

    courseId: {
      type: mongoose.Schema.Types.ObjectId,
       ref: "course", 
      required: true,
    },

    pricingUnit: {
      type: String,
      enum: ["week", "hour", "lesson", "package"],
      required: true,
    },

    weeklyPrices: [
      {
        from: Number,
        to: Number,
        price: Number,
      },
    ],

    unitPrice: Number,

    additionalFees: [
      {
        name: String,
        amount: Number,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("BasePricing", pricingSchema);

// const PricingSeason = require("../../../models/PricingSeason");
// const BasePricing = require("../../../models/BasePricing");
// const Promotion = require("../../../models/Promotion");

// async function resolveSeason(startDate) {
//   return PricingSeason.findOne({
//     status: "LIVE",
//     startDate: { $lte: startDate },
//     endDate: { $gte: startDate }
//   });
// }

// async function resolveBasePricing(courseId, seasonId, startDate) {
//   return BasePricing.findOne({
//     courseId,
//     pricingSeasonId: seasonId,
//     effectiveFrom: { $lte: startDate }
//   }).sort({ effectiveFrom: -1 });
// }

// async function resolvePromotions(courseId, seasonId, startDate) {
//   return Promotion.find({
//     pricingSeasonId: seasonId,
//     status: "ACTIVE",
//     startDate: { $lte: startDate },
//     endDate: { $gte: startDate },
//     $or: [
//       { applicableCourseIds: { $size: 0 } },
//       { applicableCourseIds: courseId }
//     ]
//   });
// }

// exports.calculatePrice = async ({ courseId, weeks, startDate }) => {
//   const season = await resolveSeason(startDate);
//   if (!season) throw new Error("No active pricing season");

//   const pricing = await resolveBasePricing(courseId, season._id, startDate);
//   if (!pricing) throw new Error("No pricing found for course");

//   const range = pricing.weekRanges.find(
//     r => weeks >= r.minWeeks && weeks <= r.maxWeeks
//   );

//   if (!range) throw new Error("Invalid week range");

//   let basePrice = range.pricePerWeek * weeks;

//   const promotions = await resolvePromotions(courseId, season._id, startDate);

//   let discount = 0;
//   promotions.forEach(p => {
//     if (p.discountType === "PERCENT") {
//       discount += (basePrice * p.discountValue) / 100;
//     }
//   });

//   return {
//     basePrice,
//     discount,
//     finalPrice: Math.max(basePrice - discount, 0)
//   };
// };



const PricingSeason = require("../../../models/PricingSeason");
const BasePricing = require("../../../models/BasePricing");
const SeasonPricing = require("../../../models/SeasonPrice");

exports.calculatePrice = async (req, res) => {
  const { courseId, weeks, startDate } = req.body;

  const season = await PricingSeason.findOne({
    status: "LIVE",
    startDate: { $lte: startDate },
    endDate: { $gte: startDate }
  });

  const base = await BasePricing.findOne({
    courseId,
    weekFrom: { $lte: weeks },
    weekTo: { $gte: weeks }
  });

  let discount = 0;

  if (season) {
    const seasonRule = await SeasonPricing.findOne({
      pricingSeasonId: season._id,
      courseId,
      weekFrom: { $lte: weeks },
      weekTo: { $gte: weeks }
    });

    if (seasonRule) {
      discount =
        seasonRule.discountType === "PERCENT"
          ? (base.pricePerWeek * weeks * seasonRule.discountValue) / 100
          : seasonRule.discountValue;
    }
  }

  const total = base.pricePerWeek * weeks;

  res.json({
    basePrice: total,
    discount,
    finalPrice: total - discount
  });
};

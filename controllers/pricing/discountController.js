const Discount = require("../../models/discount");
const BasePricing = require("../../models/BasePricing");
/**
 * CREATE DISCOUNT
 */
// exports.createDiscount = async (req, res) => {
//   try {
//     const {
//       seasonId,
//       courseIds,
//       discountType,
//       value,
//       validFrom,
//       validTo,
//       isActive,
//     } = req.body;

//     if (!seasonId || !discountType || !value || !validFrom || !validTo) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     const discount = await Discount.create({
//       seasonId,
//       courseIds,
//       discountType,
//       value,
//       validFrom,
//       validTo,
//       isActive,
//     });

//     res.status(201).json(discount);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Failed to create discount" });
//   }
// };


exports.createOrUpdateDiscount = async (req, res) => {

  try {

    const {
      _id, // optional
      name,
      seasonId,
      courseIds,
      discountType,
      value,
      validFrom,
      validTo,
      isActive,
    } = req.body;


    // validation
    if (!seasonId || !discountType || !value || !validFrom || !validTo) {

      return res.status(400).json({
        message: "Missing required fields",
      });

    }


    // ✅ UPDATE FLOW
    if (_id) {

      const updatedDiscount = await Discount.findByIdAndUpdate(

        _id,

        {
          seasonId,
          name,
          courseIds,
          discountType,
          value,
          validFrom,
          validTo,
          isActive,
        },

        {
          new: true,
          runValidators: true,
        }

      );

      if (!updatedDiscount) {

        return res.status(404).json({
          message: "Discount not found",
        });

      }

      return res.status(200).json({
        message: "Discount updated successfully",
        data: updatedDiscount,
      });

    }


    // ✅ CREATE FLOW
    const newDiscount = await Discount.create({
       name,
      seasonId,
      courseIds,
      discountType,
      value,
      validFrom,
      validTo,
      isActive,

    });


    return res.status(201).json({

      message: "Discount created successfully",
      data: newDiscount,

    });


  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to save discount",
    });

  }

};



/**
 * GET ALL DISCOUNTS (BY SEASON)
 */
exports.getDiscounts = async (req, res) => {
  try {
    const { seasonId } = req.query;

    const filter = {};

    if (seasonId) filter.seasonId = seasonId;

    const discounts = await Discount.find(filter)
      .populate("seasonId", "name")
      .populate("courseIds", "title_english") // ✅ FIXED HERE
      .sort({ createdAt: -1 });

    res.json(discounts);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch discounts" });
  }
};


// getDiscountById for udpate disocunt




exports.getDiscountByIdFetchForUpdate = async (req, res) => {
  try {

    const discount = await Discount.findById(req.params.id)

      .populate("seasonId")
      .populate("courseIds"); // ✅ FIXED


    if (!discount) {
      return res.status(404).json({
        message: "Discount not found"
      });
    }

    res.json(discount);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to fetch discount"
    });

  }
};



/**
 * GET SINGLE DISCOUNT
 */
exports.getDiscountById = async (req, res) => {

try {

const discount = await Discount.findById(req.params.id)
.populate("seasonId")
.populate("courseIds");


// GET ALL PRICING FOR THIS SEASON
const pricingList = await BasePricing.find({
 seasonId: discount.seasonId._id
});


const result = [];

for (const course of discount.courseIds) {

const pricing = pricingList.find(
 p => p.courseId.toString() === course._id.toString()
);

if (!pricing) continue;


// WEEK BASED
if (pricing.pricingUnit === "week") {

const weeklyPrices = pricing.weeklyPrices.map(w => {

const discountAmount =
discount.discountType === "percentage"
? (w.price * discount.value) / 100
: discount.value;

return {

from: w.from,
to: w.to,

originalPrice: w.price,

discountAmount,

finalPrice: w.price - discountAmount

};

});


result.push({

courseId: course._id,

courseName: course.title_english,

pricingUnit: "week",

weeklyPrices

});

}


// SINGLE PRICE
else {

const original = pricing.unitPrice;

const discountAmount =
discount.discountType === "percentage"
? (original * discount.value) / 100
: discount.value;

result.push({

courseId: course._id,

courseName: course.title_english,

pricingUnit: pricing.pricingUnit,

originalPrice: original,

discountAmount,

finalPrice: original - discountAmount

});

}

}


res.json({

discountInfo: discount,

calculatedPricing: result

});


}
catch(err){

console.log(err)

res.status(500).json({message:"error"});

}

};




/**
 * UPDATE DISCOUNT
 */
exports.updateDiscount = async (req, res) => {
  try {
    const updated = await Discount.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Discount not found" });
    }

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update discount" });
  }
};


/**
 * DELETE DISCOUNT
 */
exports.deleteDiscount = async (req, res) => {
  try {
    const deleted = await Discount.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Discount not found" });
    }

    res.json({ message: "Discount deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete discount" });
  }
};

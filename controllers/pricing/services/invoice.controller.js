const Invoice = require("../../../models/Invoice");
const PricingSeason = require("../../../models/PricingSeason");
const BasePricing = require("../../../models/BasePricing");
const Discount = require("../../../models/discount");
const Course = require("../../../models/courses");
const Season = require("../../../models/PricingSeason");

exports.generateInvoice = async (req, res) =>
{
 try
 {

  const
  {
   studentId,
   courseId,
   units
  } = req.body;


  // 1️⃣ Get LIVE Season

  const season = await PricingSeason.findOne({
   status: "LIVE"
  });

  if (!season)
   return res.status(400).json({
    message: "No live season"
   });


  // 2️⃣ Get Course

  const course = await Course.findById(courseId);


  // 3️⃣ Get Pricing

  const pricing = await BasePricing.findOne({
   pricingSeasonId: season._id,
   courseId
  });


  if (!pricing)
   return res.status(400).json({
    message: "Pricing not found"
   });



  const unitPrice = pricing.price;

  const subtotal = unitPrice * units;



  // 4️⃣ Get Discount

  const discount = await Discount.findOne({

   seasonId: season._id,
   courseIds: courseId,
   isActive: true

  });



  let discountAmount = 0;


  if (discount)
  {

   if (discount.discountType === "percentage")
    discountAmount =
     subtotal * discount.value / 100;

   else
    discountAmount =
     discount.value;

  }


  const total =
   subtotal - discountAmount;



  // 5️⃣ CREATE INVOICE SNAPSHOT


  const invoice =
   await Invoice.create({

    studentId,


    seasonSnapshot:
    {
     seasonId: season._id,
     name: season.name
    },


    courseSnapshot:
    {
     courseId,
     courseName: course.title_english,
     pricingUnit: pricing.pricingUnit,
     duration: units
    },


    pricingSnapshot:
    {
     unitPrice,
     pricingUnit: pricing.pricingUnit,
     units
    },


    discountSnapshot:
     discount ?
     {
      discountId: discount._id,
      type: discount.discountType,
      value: discount.value,
      amount: discountAmount
     }
     : null,


    subtotal,

    discountAmount,

    total,

    remaining: total

   });



  res.json(invoice);


 }
 catch (err)
 {
  console.log(err);
  res.status(500).json({ message: err.message });
 }
};




// const BasePricing = require("../models/BasePricing");
const crypto = require("crypto");

// exports.previewInvoice = async (req, res) => {

//  try {

//   const {

//    seasonId,
//    courseId,
//    pricingUnit,
//    weeks,
//    daysPerWeek,
//    hoursPerWeek,
//    lessonsPerWeek

//   } = req.body;


//   // ✅ Validate required fields

//   if (!seasonId || !courseId || !pricingUnit)
//   {
//    return res.status(400).json({
//     error: "Missing required fields"
//    });
//   }


//   // ✅ Find pricing by course AND season

//   const pricing = await BasePricing.findOne({
//    courseId,
//    seasonId
//   })
//   .populate("courseId")
//   .populate("seasonId");


//   if (!pricing)
//   {
//    return res.status(404).json({
//     error: "Pricing not found for this course and season"
//    });
//   }


//   let subtotal = 0;

//   let unitPrice = 0;

//   let unitsUsed = 0;



//   // ===============================
//   // WEEK PRICING
//   // ===============================

//   if (pricingUnit === "week")
//   {

//    unitsUsed = weeks;

//    const range = pricing.weeklyPrices.find(
//     r => weeks >= r.from && weeks <= r.to
//    );

//    if (!range)
//    {
//     return res.status(400).json({
//      error: "No weekly pricing range found"
//     });
//    }

//    unitPrice = range.price;

//    subtotal = weeks * unitPrice;

//   }



//   // ===============================
//   // HOUR PRICING
//   // ===============================

//   else if (pricingUnit === "hour")
//   {

//    unitsUsed = hoursPerWeek * weeks;

//    unitPrice = pricing.unitPrice;

//    subtotal = unitsUsed * unitPrice;

//   }



//   // ===============================
//   // LESSON PRICING
//   // ===============================

//   else if (pricingUnit === "lesson")
//   {

//    unitsUsed = lessonsPerWeek * weeks;

//    unitPrice = pricing.unitPrice;

//    subtotal = unitsUsed * unitPrice;

//   }



//   // ===============================
//   // PACKAGE PRICING
//   // ===============================

//   else if (pricingUnit === "package")
//   {

//    unitsUsed = 1;

//    unitPrice = pricing.unitPrice;

//    subtotal = unitPrice;

//   }



//   // ===============================
//   // ADDITIONAL FEES
//   // ===============================

//   let additionalFeesTotal = 0;

//   let additionalFeesBreakdown = [];

//   if (pricing.additionalFees?.length)
//   {

//    additionalFeesBreakdown =
//     pricing.additionalFees.map(fee => {

//      additionalFeesTotal += fee.amount;

//      return {
//       name: fee.name,
//       amount: fee.amount
//      };

//     });

//   }



//   // ===============================
//   // FINAL TOTAL
//   // ===============================

//   const total = subtotal + additionalFeesTotal;



//   // ===============================
//   // GENERATE INVOICE NUMBER
//   // ===============================

//   const invoiceNumber =
//    "INV-" +
//    new Date().getFullYear() +
//    "-" +
//    crypto.randomBytes(3).toString("hex").toUpperCase();



//   // ===============================
//   // RESPONSE
//   // ===============================

//   res.json({

//    success: true,

//    invoiceNumber,

  
//    course: pricing.courseId.title_english,

//    season: pricing.seasonId.name,

//    pricingUnit,

//    unitsUsed,

//    unitPrice,

//    subtotal,

//    additionalFees: additionalFeesBreakdown,

//    additionalFeesTotal,

//    total

//   });


//  }
//  catch (err)
//  {

//   console.error(err);

//   res.status(500).json({
//    error: err.message
//   });

//  }

// };

// exports.previewInvoice =
// async (req,res)=>
// {

// try{

// const {courseId,weeks}=
// req.body;

// console.log("Payload:",courseId,weeks);


// // ✅ STEP 1 — find active season

// const season =
// await PricingSeason.findOne({
//  status:"LIVE"
// });
// console.log("Season found:",season);
// if(!season)
// throw new Error("No active season");


// // ✅ STEP 2 — find pricing

// const pricing =
// await BasePricing.findOne({

//  courseId:courseId,

//  seasonId:season._id,

//  pricingUnit:"week"

// });


// console.log("Pricing found:",pricing);


// if(!pricing)
// throw new Error(
// "BasePricing not found for this course"
// );


// // ✅ STEP 3 — get weekly price

// const weeklyPriceObj =
// pricing.weeklyPrices.find(

// (p)=>
// weeks>=p.from &&
// weeks<=p.to

// );


// if(!weeklyPriceObj)
// throw new Error(
// "No pricing range found"
// );


// const weeklyPrice =
// weeklyPriceObj.price;


// // ✅ STEP 4 — calculate

// const subtotal =
// weeklyPrice * weeks;


// res.json({

// invoiceNumber:
// "INV-"+Date.now(),

// subtotal,

// discountAmount:0,

// total:subtotal

// });

// }
// catch(err){

// console.error(err);

// res.status(500).json({

// message:err.message

// });

// }

// };




//final preview invoice

exports.previewInvoice = async (req, res) => {

 try {

  const {
   seasonId,
   courseId,
   pricingUnit,
   weeks,
   daysPerWeek,
   hoursPerWeek,
   lessonsPerWeek,
   discountId,
   specialDiscount
  } = req.body;


  // ===============================
  // VALIDATION
  // ===============================

  if (!seasonId || !courseId || !pricingUnit) {
   return res.status(400).json({
    error: "Missing required fields"
   });
  }


  // ===============================
  // FIND PRICING
  // ===============================

  const pricing = await BasePricing.findOne({
   courseId,
   seasonId
  })
   .populate("courseId")
   .populate("seasonId");

  if (!pricing) {
   return res.status(404).json({
    error: "Pricing not found for this course and season"
   });
  }


  let subtotal = 0;
  let unitPrice = 0;
  let unitsUsed = 0;


  // ===============================
  // WEEK PRICING
  // ===============================

  if (pricingUnit === "week") {

   unitsUsed = weeks;

   const range = pricing.weeklyPrices.find(
    r => weeks >= r.from && weeks <= r.to
   );

   if (!range) {
    return res.status(400).json({
     error: "No weekly pricing range found"
    });
   }

   unitPrice = range.price;
   subtotal = weeks * unitPrice;
  }


  // ===============================
  // HOUR PRICING
  // ===============================

  else if (pricingUnit === "hour") {

   unitsUsed = hoursPerWeek * weeks;
   unitPrice = pricing.unitPrice;
   subtotal = unitsUsed * unitPrice;
  }


  // ===============================
  // LESSON PRICING
  // ===============================

  else if (pricingUnit === "lesson") {

   unitsUsed = lessonsPerWeek * weeks;
   unitPrice = pricing.unitPrice;
   subtotal = unitsUsed * unitPrice;
  }


  // ===============================
  // PACKAGE PRICING
  // ===============================

  else if (pricingUnit === "package") {

   unitsUsed = 1;
   unitPrice = pricing.unitPrice;
   subtotal = unitPrice;
  }


  // ===============================
  // ADDITIONAL FEES
  // ===============================

  let additionalFeesTotal = 0;
  let additionalFeesBreakdown = [];

  if (pricing.additionalFees?.length) {

   additionalFeesBreakdown = pricing.additionalFees.map(fee => {

    additionalFeesTotal += fee.amount;

    return {
     name: fee.name,
     amount: fee.amount
    };

   });

  }


  // ===============================
  // DISCOUNT LOGIC (ON SUBTOTAL)
  // ===============================

  let discountAmount = 0;
  let discountInfo = null;

  if (discountId) {

   const discount = await Discount.findById(discountId);

   if (discount) {

    const now = new Date();

    if (!discount.isActive) {
     return res.status(400).json({
      error: "Discount is inactive"
     });
    }

    if (
     new Date(discount.validFrom) > now ||
     new Date(discount.validTo) < now
    ) {
     return res.status(400).json({
      error: "Discount expired or not valid yet"
     });
    }

    const isCourseValid = discount.courseIds.some(
     id => id.toString() === courseId
    );

    if (!isCourseValid) {
     return res.status(400).json({
      error: "Discount not valid for this course"
     });
    }

    discountInfo = {
     name: discount.name,
     type: discount.discountType,
     value: discount.value
    };

    if (discount.discountType === "percentage") {
     discountAmount = (subtotal * discount.value) / 100;
    }

    if (discount.discountType === "flat") {
     discountAmount = discount.value;
    }

   }

  }


  // ===============================
  // SPECIAL DISCOUNT
  // ===============================

  if (specialDiscount) {

   discountAmount = specialDiscount;

   discountInfo = {
    name: "Special Discount",
    type: "flat",
    value: specialDiscount
   };

  }


  // ===============================
  // SAFETY CHECK (cannot exceed subtotal)
  // ===============================

  if (discountAmount > subtotal) {
   discountAmount = subtotal;
  }


  // ===============================
  // FINAL TOTAL CALCULATION
  // ===============================

  discountAmount = Math.round(discountAmount);

  const discountedSubtotal = subtotal - discountAmount;

  const grossTotal = subtotal + additionalFeesTotal;

  const total = Math.round(discountedSubtotal + additionalFeesTotal);


  // ===============================
  // GENERATE INVOICE NUMBER
  // ===============================

  const invoiceNumber =
   "INV-" +
   new Date().getFullYear() +
   "-" +
   crypto.randomBytes(3).toString("hex").toUpperCase();


  // ===============================
  // RESPONSE
  // ===============================

  res.json({

   success: true,

   invoiceNumber,

   course: pricing.courseId.title_english,

   season: pricing.seasonId.name,

   pricingUnit,

   unitsUsed,

   unitPrice,

   subtotal,

   additionalFees: additionalFeesBreakdown,

   additionalFeesTotal,

   grossTotal,

   discount: discountInfo,

   discountAmount,

   total

  });

 }
 catch (err) {

  console.error(err);

  res.status(500).json({
   error: err.message
  });

 }

};





exports.finalizeInvoice =
async(req,res)=>
{

 const data = req.body;


 const invoice =
 await Invoice.create({

  ...data,

  status:"FINAL"

 });


 res.json(invoice);

};



exports.replaceInvoice =
async(req,res)=>
{

 const
 {
  studentCourseId,
  newInvoiceData
 } = req.body;


 const oldInvoice =
 await Invoice.findOne({

  studentCourseId

 });


 if(oldInvoice &&
 oldInvoice.status !== "DRAFT" &&
 oldInvoice.status !== "FINAL")
 {
  return res.status(400).json({
   message:"Payment already started"
  });
 }


 if(oldInvoice)
 await Invoice.deleteOne({
  _id: oldInvoice._id
 });



 const newInvoice =
 await Invoice.create({

  ...newInvoiceData

 });



 res.json(newInvoice);

};

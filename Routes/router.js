const express = require("express");
const router = new express.Router();
const { getDashboardStats } = require("../controllers/dashboard/dashboardController");

// const agentController = require('../controllers/agent_controller');
// const agentEmployeeController = require("../controllers/agentEmployee_controller")
// const candidateController = require('../controllers/candidate-controller');
const dynamicController = require('../controllers/main-controller');
const dynamicController1 = require('../controllers/post-data-controller');
const postUpdateSingleCollection = require('../controllers/post-for-singleCollection');

const getbookingsdata = require("../controllers/getapi/get-bookings");
const getSingleBookingData = require("../controllers/getapi/get-single-bookingData");
const updateById = require("../controllers/getapi/updateByCandidateid");
const deleteRecord = require("../controllers/delete api/deleteRecord");
const deleteByCandidateId = require("../controllers/delete api/deleteByCandidateId");
const getFieldsList = require("../controllers/getapi/get-fields-list");
const updateRecord = require("../controllers/update-api")
const { getCandidateCourses } = require('../controllers/getapi/get_class_candidates');
const getScheduleClassList = require("../controllers/getapi/schedule_class_list");
const CreateNewBookingData = require("../controllers/booking_canididate_waitingList");
const getBookingWaitingList = require("../controllers/getapi/getBookingWaiting");
const createDummyClass = require("../controllers/create_dummy_class")
const ScheduleDuumyClassList = require("../controllers/schedule_dummy_class_list");
const validateClass = require("../controllers/class_validation_controller")
const { FurtherContactUpdate } = require('../controllers/further_contact_update');
const { getEmployeesByAgentName } = require('../controllers/getapi/get_agentEmployee_listByAgentName');
const getWaitingListDummy = require("../controllers/getapi/get_dummy_waiting_list")

const getWeekdayOfClass = require("../controllers/getapi/get_class_weekday")

// const validateClasses = require("../controllers/validate_classes")

const { validateClassMiddleware, validateClassHandler } = require('../controllers/validate_classes');
const { newEnquiryForm } = require('../controllers/new_enq_form'); 
const { loginUser } = require('../controllers/login_web_enquiry'); 
const getNewEnqData = require('../controllers/get_new_enq_data');

const sendMail = require("../controllers/send email/send_mail");

const sendOtpForgot = require("../controllers/send email/forgot_pass_otp_verify");
// const { getContacts } = require('../controllers/getapi/hubspotController');

const { uploadBookingFiles } = require("../controllers/bookingUpload/bookingController");
const upload = require("../middleware/uploadMiddleware");

// 
const { login } = require('../controllers/login/authController');

const {
  filterBookings,
  exportBookings,
} = require("../controllers/bookingUpload/bookingfilter");


// import  enquiriesFromHubspot  from "../controllers/hubspotContacts/enquiriesFromHubspot";
const { enquiriesFromHubspot } = require('../controllers/hubspotContacts/enquiriesFromHubspot')


const { getEnquiriesHubspot } = require("../controllers//hubspotContacts/get_hubpost_enquiries");


const { convertEnquiryToBooking, convertEnquiryToProvisional } = require("../controllers/hubspotContacts/enquiry_to_booking");




const { generateWeeks, getWeeks  } = require("../controllers/dashboard/generateweek");


const classCtrl = require("../controllers/class_logic/classController");

const { convertToActive } = require("../controllers/bookingUpload/convertToActiveController");


const { getBookingsByDateRange } = require("../controllers/bookingUpload/getBookingLIst");

const { getStudentsByClassInstance } = require("../controllers/class_logic/getClassedStudentlList");
const {
  getUnclassedActiveStudents
} = require("../controllers/bookingUpload/tobeClassed");



const discountController = require("../controllers/pricing/discountController");

const seasons = require("../controllers/pricing/pricingSeason.controller");
const basePrice = require("../controllers/pricing/basePricing.controller");
const discount = require("../controllers/pricing/seasonPricing.controller");
const calc = require("../controllers/pricing/calculation.controller");



const invoiceController =
 require("../controllers/pricing/services/invoice.controller");
const paymentController =
 require("../controllers/pricing/services/payment.controller");


const { getActiveDiscountsByCourse } = require("../controllers/pricing/services/getCurrentDiscount");

router.post("/active-discounts", getActiveDiscountsByCourse);
 

 router.post(
 "/generate",
 invoiceController.generateInvoice
);

router.post(
 "/invoice/preview",
 invoiceController.previewInvoice
);

router.post(
 "/invoice/replace",
 invoiceController.previewInvoice
);

router.post(
 "/add",
 paymentController.addPayment
);


router.post("/add_discount", discountController.createOrUpdateDiscount);
router.get("/get_discount", discountController.getDiscounts);
router.get("/discountbyid/:id", discountController.getDiscountById);
router.get("/discountbyidToFetch/:id", discountController.getDiscountByIdFetchForUpdate);

router.put("/editdiscount/:id", discountController.updateDiscount);
router.delete("/deletediscount/:id", discountController.deleteDiscount);









router.post("/season", seasons.createSeason);
router.get("/season", seasons.getAllSeasons);
router.post("/season/:id/publish", seasons.publishSeason);


//new
router.post("/add_price", basePrice.createPricing);
router.get("/get_price", basePrice.getPricingList);
router.get("/get_price/:id", basePrice.getPricingById);
router.delete("/pricing/:id", basePrice.deletePricing);



router.post("/base", basePrice.saveBasePricing);
router.get("/base/:courseId", basePrice.getBasePricingByCourse);
router.get("/base/price", basePrice.getBasePricing);
router.get("/base_price", basePrice.getCourseBasePricingTree);




router.post("/discount", discount.saveSeasonPricing);

router.post("/calculate", calc.calculatePrice);


















router.get(
  "/students/unclassed-active",
  getUnclassedActiveStudents
);
router.post("/classed_students", getStudentsByClassInstance);



// POST: Get bookings within date range
router.post("/get-bookings-by-week", getBookingsByDateRange);

router.get("/convert-to-active/:id", convertToActive);


// routes/classRoutes.js
router.post('/class-package', classCtrl.addClass);
router.get('/schedule/current', classCtrl.getCurrentWeekSchedule);
router.get('/schedule/week/:gw', classCtrl.getWeekSchedule);
router.get("/weeklyclass", classCtrl.getWeeklyClassSummary);
router.get("/class/week/:id", classCtrl.getClassPackageWeekDetails);
router.post("/assign-student", classCtrl.assignStudentToClass);



router.post("/generateweek", generateWeeks);
router.get("/weeklist", getWeeks);



router.get("/dashboard", getDashboardStats);

router.post("/:id/convert", convertEnquiryToBooking);
router.post("/:id/convertprovisional", convertEnquiryToProvisional);


router.post("/enquiries-hubspot", getEnquiriesHubspot);

router.get("/hubspot/import", enquiriesFromHubspot);


// 🔹 Filter API
router.post("/bookings/filter", filterBookings);

// 🔹 Export API
router.post("/bookings/export", exportBookings);


router.post('/login', login);
// router.post('/sync-contacts', getHubContacts);


router.post(
  "/:id/upload",
  upload.fields([
    { name: "passport" },
    { name: "visa" },
    { name: "other_docs" },
  ]),
  uploadBookingFiles
);


router.post('/sendOTP_reset', sendOtpForgot.requestOtpToReset);

router.post('/verifyOTP_reset', sendOtpForgot.verifyOtpToReset);

router.post('/reset_password', sendOtpForgot.updatePassword);


router.post('/enquiry-web', newEnquiryForm);
router.post('/enquiry-login', loginUser);
router.post('/getEnqRecord', getNewEnqData.getUserData);
router.post('/send-email', sendMail.sendEmail);



router.post('/createdata', dynamicController1.createDocument);
router.post('/createdataOne', postUpdateSingleCollection.createDocument1);

// router.post('/test', (req, res) => {
//     console.log("Test route reached:", req.body);
//     res.json({ message: "Test route success" });
//   });

router.post('/bookingdata', CreateNewBookingData.CreateBookingData);

//only update record api
router.post('/updateapi', updateRecord.UpdateRecord);



router.post('/getdata', dynamicController.getCollectionData);

router.get('/getbookings', getbookingsdata.getAllCandidateData);

router.post('/getOnebookings', getSingleBookingData.getOneCandidateData);

router.post('/updateDocument', updateById.updateDocument);

router.post('/getFieldList', getFieldsList.getList);


router.post('/deleteRecord', deleteRecord.deleteData);
router.post('/deleteRecordByCandidateId', deleteByCandidateId.deleteDataByCandidateId);

router.post('/candidate-courses', getCandidateCourses);

router.get('/dummy-class-schedule', ScheduleDuumyClassList.getScheduleDummyClassData);

router.get('/fetchClassData', getScheduleClassList.getScheduleData);
router.post('/fetchBookingWaitingList', getBookingWaitingList.GetBookingsByClassId);
router.get('/createDummyClass', createDummyClass.getWaitingClassData);


//class validation
router.post('/validateClass', validateClass.validateSchedule);
router.put('/updateFurtherContacts', FurtherContactUpdate);
router.post('/agency-employees', getEmployeesByAgentName);
router.post('/dummy-waiting', getWaitingListDummy.getWaitingBookings);

router.post('/get-weekdays', getWeekdayOfClass.getWeekdays);

// router.post('/validate-classes', validateClasses.ValidateClass);
router.post('/validate-classes', validateClassMiddleware, validateClassHandler);

// hubspot api
// router.get('/contacts', getContacts);

module.exports = router;
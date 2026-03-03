const express = require("express");
const { uploadBookingFiles } = require("../controllers/bookingUpload/bookingController");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// Route for uploading booking files
router.post(
  "/:id/upload",
  upload.fields([
    { name: "passport" },
    { name: "visa" },
    { name: "other_docs" },
  ]),
  uploadBookingFiles
);

module.exports = router;

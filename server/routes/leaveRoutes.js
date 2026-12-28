
const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const upload = require("../middleware/upload");
const {submitLeaveApplication, getMyLeaveRequests} = require("../controllers/leaveController");

// Get logged-in employee's leave requests
router.get("/", authenticate, getMyLeaveRequests);

// Submit leave application
router.post(
  "/apply",
  authenticate,
  upload,
  submitLeaveApplication
);

module.exports = router;
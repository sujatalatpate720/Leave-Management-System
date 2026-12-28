const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");

const {getMyLeaveBalance} = require("../controllers/leaveBalanceController");

// get logged-in employee's leave balance
router.get("/my", authenticate, getMyLeaveBalance);

module.exports = router;
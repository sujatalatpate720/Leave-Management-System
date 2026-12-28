
const express = require("express");
const router = express.Router();

const {
  getPendingLeaveRequest,
  approveLeaveRequest,
  getApprovedLeaveRequests,
  rejectLeaveRequest,
   getRejectedLeaveRequests,
  getTeamLeaveRequests
} = require("../controllers/leaveRequestController");

//get pending leave request
router.get("/Pending", getPendingLeaveRequest);

//aprove  leave request
router.patch("/approve/:id", approveLeaveRequest);

//get  approve leave request
router.get("/approve", getApprovedLeaveRequests);

//reject leave request
router.patch("/reject/:id", rejectLeaveRequest);

//get reject leave request
router.get("/reject", getRejectedLeaveRequests);

//get team leave request
router.get("/team", getTeamLeaveRequests);

module.exports = router;

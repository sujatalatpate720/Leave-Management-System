const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const authorize = require("../middleware/authorize");
const upload = require("../middleware/upload");

const {
    submitLeaveApplication,
    getMyLeaveRequests,
    getPendingLeaveRequests,
    approveLeaveRequest,
    rejectLeaveRequest,
    getApprovedLeaveRequests
} = require("../controllers/leaveController");

// Employee: Get logged-in employee's leave requests
router.get("/", authenticate, getMyLeaveRequests);

// Employee: Submit leave application
router.post(
    "/apply",
    authenticate,
    upload,
    submitLeaveApplication
);

// Supervisor / HR: Get pending leave requests
router.get(
    "/pending",
    authenticate,
    authorize("Supervisor", "HR"),
    getPendingLeaveRequests
);

// Supervisor / HR: Approve leave request
router.patch(
    "/:requestId/approve",
    authenticate,
    authorize("Supervisor", "HR"),
    approveLeaveRequest
);

// Supervisor / HR: Reject leave request
router.patch(
    "/:requestId/reject",
    authenticate,
    authorize("Supervisor", "HR"),
    rejectLeaveRequest
);

// Supervisor / HR: Get approved leave requests
router.get(
    "/approved",
    authenticate,
    authorize("Supervisor", "HR"),
    getApprovedLeaveRequests
);

module.exports = router;

const LeaveRequest = require("../models/LeaveRequest");

// Get Pending Leave Requests
const getPendingLeaveRequest = async (req, res) => {
  try {
    const requests = await LeaveRequest.find({
      status: "PENDING"
    });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Approve Leave Request
const approveLeaveRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await LeaveRequest.findOneAndUpdate(
      { requestId: id, status: "PENDING" },
      { status: "APPROVED" },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({
        message: "Leave request not found"
      });
    }

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Approve leave request

const getApprovedLeaveRequests = async (req, res) => {
  try {
    const requests = await LeaveRequest.find({
      status: "APPROVED"
    });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Reject Leave Request
const rejectLeaveRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await LeaveRequest.findOneAndUpdate(
      { requestId: id, status: "PENDING" },
      { status: "REJECTED" },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({
        message: "Leave request not found"
      });
    }

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//get reject leave request

const getRejectedLeaveRequests = async (req, res) => {
  try {
    const requests = await LeaveRequest.find({
      status: "REJECTED"
    });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Team Leave Requests
const getTeamLeaveRequests = async (req, res) => {
  try {
    const requests = await LeaveRequest.find();
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Export All Controllers
module.exports = {
  getPendingLeaveRequest,
  approveLeaveRequest,
  getApprovedLeaveRequests,
  rejectLeaveRequest,
   getRejectedLeaveRequests,
  getTeamLeaveRequests
};

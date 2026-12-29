const crypto = require("crypto");
const LeaveApplication = require("../models/LeaveApplicationModel");

const allowedLeaveTypes = [
    "Casual",
    "Sick",
    "Privilege",
    "Maternity",
    "Compensatory"
];

const allowedDayTypes = [
    "Full Day",
    "First Half",
    "Second Half"
];

const formatDate = (date) => {
  const day = String(date.getUTCDate()).padStart(2, "0");

  const months = [
    "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
    "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
  ];

  const month = months[date.getUTCMonth()];
  const year = date.getUTCFullYear();

  return `${day}-${month}-${year}`;
};
const parseDate = (dateString) => {
  if (
    typeof dateString !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dateString)
  ) {
    return null;
  }

  const date = new Date(`${dateString}T00:00:00.000Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== dateString
  ) {
    return null;
  }

  return date;
};
// calculate leave duration
const calculateLeaveDuration = (
    startDate,
    endDate,
    leaveType,
    dayType
) => {
    const isSingleDay = startDate.getTime() === endDate.getTime();

    if(!isSingleDay && dayType !== "Full Day")
    {
        return null;
    }

    // Maternity leave counts all calendar days.
    if(leaveType === "Maternity")
    {
        if(dayType !== "Full Day")
        {
            return null;
        }

        const difference = (endDate - startDate) / (1000 * 60 * 60 * 24);
        return difference + 1;
    }

    let duration = 0;
    const currentDate = new Date(startDate);

    while(currentDate <= endDate)
    {
        const day = currentDate.getUTCDay();
        // Exclude Saturday and Sunday.
        if(day !== 0 && day !== 6)
        {
            duration++;
        }
        currentDate.setUTCDate(currentDate.getUTCDate()+1);
    }
    // Half day calculation for a single working day.
    if(isSingleDay && duration === 1 && dayType !== "Full Day")
    {
        return 0.5;
    }
    return duration;
}

// Submit Leave Application
const submitLeaveApplication = async (req, res) => {
  try {
    const {
      leaveType,
      startDate,
      endDate,
      dayType = "Full Day",
      reason
    } = req.body;

    // 1. Validate required fields.
    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({
        message: "Please provide all required leave details."
      });
    }

    // 2. Validate leave type.
    if (!allowedLeaveTypes.includes(leaveType)) {
      return res.status(400).json({
        message: "Invalid leave type."
      });
    }

    // 3. Validate day type.
    if (!allowedDayTypes.includes(dayType)) {
      return res.status(400).json({
        message: "Invalid leave duration type."
      });
    }

    // 4. Validate reason.
    if (typeof reason !== "string") {
  return res.status(400).json({
    message: "Reason must be text."
  });
}

const trimmedReason = reason.trim();

if (!trimmedReason || trimmedReason.length > 500) {
      return res.status(400).json({
        message: "Reason is required and must not exceed 500 characters."
      });
    }

    // 5. Validate dates.
    const parsedStartDate = parseDate(startDate);
    const parsedEndDate = parseDate(endDate);

    if (!parsedStartDate || !parsedEndDate) {
      return res.status(400).json({
        message: "Please provide valid dates in YYYY-MM-DD format."
      });
    }

    if (parsedEndDate < parsedStartDate) {
      return res.status(400).json({
        message: "End date cannot be earlier than start date."
      });
    }

    // 6. Apply date rules.
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const minimumStartDate = new Date(today);

    if (leaveType === "Maternity") {
      minimumStartDate.setUTCDate(
        minimumStartDate.getUTCDate() + 56
      );
    }

    if (parsedStartDate < minimumStartDate) {
      return res.status(400).json({
        message:
          leaveType === "Maternity"
            ? "Maternity Leave must be applied for at least 56 days in advance."
            : "Past leave dates are not allowed under the current application policy."
      });
    }

    // 7. Calculate duration on the backend.
    const duration = calculateLeaveDuration(
      parsedStartDate,
      parsedEndDate,
      leaveType,
      dayType
    );

    if (duration === null) {
      return res.status(400).json({
        message: "Half-day leave is allowed only for a single date."
      });
    }

    if (duration <= 0) {
      return res.status(400).json({
        message: "Selected dates do not contain any working days."
      });
    }

    // 8. Check supporting document for Sick Leave over 2 days.
    if (
      leaveType === "Sick" &&
      duration > 2 &&
      !req.file
    ) {
      return res.status(400).json({
        message:
          "Supporting document is required for Sick Leave exceeding 2 days."
      });
    }

    // 9. Get employee identity from authenticated token.
    const employeeId = req.user?.oid;
    const employeeEmail = req.user?.email;

    if (!employeeId || !employeeEmail) {
      return res.status(401).json({
        message: "Employee authentication details are missing."
      });
    }

    // 10. Generate unique request ID.
    const requestId =
      `LR-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    // 11. Save application in MongoDB.
    const leaveApplication = await LeaveApplication.create({
      requestId,
      employeeId,
      employeeEmail,
      leaveType,
      startDate: parsedStartDate,
      endDate: parsedEndDate,
      duration,
      dayType,
      reason: trimmedReason,
      supportingDocument: req.file
        ? req.file.filename
        : null,
      status: "Pending"
    });

    return res.status(201).json({
  message: "Leave application submitted successfully.",
  leaveApplication: {
    ...leaveApplication.toObject(),
    startDate: formatDate(leaveApplication.startDate),
    endDate: formatDate(leaveApplication.endDate)
  }
});

  } catch (error) {
    console.error("Leave application error:", error);

    return res.status(500).json({
      message: "Unable to submit leave application."
    });
  }
};

// Get leave request submitted by login employee
const getMyLeaveRequests = async (req, res) => {
    try
    {
        const employeeId = req.user?.oid;

        if(!employeeId)
        {
        return res.status(401).json({
        message: "Employee authentication required."
        });
        }
        const leaveRequests = await LeaveApplication.find({
            employeeId: employeeId
        }).sort({submittedAt: -1});

        return res.status(200).json({
            message: "Leave requests retrieved successfully.",
            leaveRequests
        })
    }catch (error) {
    console.error("Get Leave Requests Error:", error);

    return res.status(500).json({
      message: "Unable to retrieve leave requests."
    });
    }
}
// Get all pending leave requests (Supervisor / HR)
const getPendingLeaveRequests = async (req, res) => {
    try {
        const leaveRequests = await LeaveApplication.find({
            status: "Pending"
        }).sort({ submittedAt: -1 });

        return res.status(200).json(leaveRequests);

    } catch (error) {
        console.error("Get Pending Leave Requests Error:", error);

        return res.status(500).json({
            message: "Unable to retrieve pending leave requests."
        });
    }
};

// Approve leave request (Supervisor / HR)
const approveLeaveRequest = async (req, res) => {
    try {
        const { requestId } = req.params;

        const leaveRequest = await LeaveApplication.findOneAndUpdate(
            {
                requestId,
                status: "Pending"
            },
            {
                status: "Approved"
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!leaveRequest) {
            return res.status(404).json({
                message: "Pending leave request not found."
            });
        }

        return res.status(200).json({
            message: "Leave request approved successfully.",
            leaveRequest
        });

    } catch (error) {
        console.error("Approve Leave Request Error:", error);

        return res.status(500).json({
            message: "Unable to approve leave request."
        });
    }
};

// Reject leave request (Supervisor / HR)
const rejectLeaveRequest = async (req, res) => {
    try {
        const { requestId } = req.params;

        const leaveRequest = await LeaveApplication.findOneAndUpdate(
            {
                requestId,
                status: "Pending"
            },
            {
                status: "Rejected"
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!leaveRequest) {
            return res.status(404).json({
                message: "Pending leave request not found."
            });
        }

        return res.status(200).json({
            message: "Leave request rejected successfully.",
            leaveRequest
        });

    } catch (error) {
        console.error("Reject Leave Request Error:", error);

        return res.status(500).json({
            message: "Unable to reject leave request."
        });
    }
};

// Get all approved leave requests (Supervisor / HR)
const getApprovedLeaveRequests = async (req, res) => {
    try {
        const leaveRequests = await LeaveApplication.find({
            status: "Approved"
        }).sort({ submittedAt: -1 });

        return res.status(200).json(leaveRequests);

    } catch (error) {
        console.error("Get Approved Leave Requests Error:", error);

        return res.status(500).json({
            message: "Unable to retrieve approved leave requests."
        });
    }
};

module.exports = {
    submitLeaveApplication,
    getMyLeaveRequests,
    getPendingLeaveRequests,
    approveLeaveRequest,
    rejectLeaveRequest,
    getApprovedLeaveRequests
};


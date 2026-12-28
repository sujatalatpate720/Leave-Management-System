const LeaveApplication = require("../models/LeaveApplicationModel");

//temporary leave entitlements.

const leaveEntitlements = {
    Casual: 12,
    Sick: 6,
    Privilege: 6
};

// Get logged-in employee's leave balance
const getMyLeaveBalance = async (req, res) => {
    try{
        // get employee identity from authenticated microsoft token
        const employeeId = req.user?.oid;

        if(!employeeId)
        {
            return res.status(401).json({
                message: "Employee authentication required."
            });
        }

        // Get this employee's leave application from MongoDB
        const leaveApplications = await LeaveApplication.find({
            employeeId: employeeId,
            status: {$in: ["Approved", "Pending"]},
            leaveType: {$in: Object.keys(leaveEntitlements)}
        }).select("leaveType duration status");

        // Prepare Balance details
        const leaveBalances = Object.entries(leaveEntitlements).map(([leaveType, entitlement])=>{
            let availed = 0;
            let pending = 0;

            // calculate approved and pending leave
        leaveApplications.forEach((application) => {
            if(application.leaveType === leaveType)
            {
                if(application.status === "Approved")
                {
                    availed += application.duration;
                }
                if(application.status === "Pending")
                {
                    pending += application.duration;
                }

            }  
        });

        const available = entitlement - availed - pending;

        return{
            leaveType,
            entitlement,
            availed,
            pending,
            available
        };
    }
); return res.status(200).json({
      message: "Leave balance retrieved successfully.",
      leaveBalances
    });
    } catch (error) {
    console.error("Get Leave Balance Error:", error);

    return res.status(500).json({
      message: "Unable to retrieve leave balance."
    });
  }
}

module.exports = {
  getMyLeaveBalance
};
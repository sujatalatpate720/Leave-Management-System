
const mongoose = require('mongoose');

const leaveApprovalSchema = new mongoose.Schema(
  {
    requestId: 
    { type: String, 
        required: true 
    },

    approverEmployeeId: 
    { type: String,
         required: true
         },

    approverRole: {
         type: String, 
         enum: ['MANAGER', 'HR'],
          default: 'MANAGER'
         },

    approvalStatus: 
    { type: String, 
        enum: ['APPROVED', 'REJECTED'],
         required: true 
        },

    remarks: 
    { type: String,
         maxlength: 500
         },

    actionDate: {
         type: Date,
          default: Date.now
         }
  },
  { timestamps: true }
);

module.exports = mongoose.model('LeaveApproval', leaveApprovalSchema);

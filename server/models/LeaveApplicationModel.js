const mongoose = require("mongoose")

const leaveApplicationSchema = new mongoose.Schema(
    {
        requestId: {
            type: String,
            unique: true,
            required: true
        },

        employeeId: {
            type: String,
            required: true
        },

        employeeEmail: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        leaveType:{
            type: String,
            required: true,
            enum: [
                "Casual",
                "Sick",
                "Privilege",
                "Maternity",
                "Compensatory"
            ]
        },
        
        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true
        },

        duration: {
            type: Number,
            required: true,
            min: 0.5
        },

        dayType: {
            type: String,
            required: true,
            enum: ["Full Day", "First Half", "Second Half"],
            default: "Full Day"
        },

        reason: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        },

        supportingDocument:{
            type: String,
            default: null
        },

        status: {
            type: String,
            enum: ["Pending", "Approved", "Rejected", "Cancelled"],
            default: "Pending"
        },

        submittedAt: {
        type: Date,
        default: Date.now
        }

    },
    {
    timestamps: true
  }
)

module.exports = mongoose.model(
  "LeaveApplication",
  leaveApplicationSchema
);

const mongoose = require("mongoose");

const userRoleSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        role: {
            type: String,
            required: true,
            enum: ["Supervisor", "HR"]
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate role assignment
userRoleSchema.index(
    { email: 1, role: 1 },
    { unique: true }
);

module.exports = mongoose.model("UserRole", userRoleSchema);

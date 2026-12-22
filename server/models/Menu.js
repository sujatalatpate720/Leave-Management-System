
const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema(
  {
    menuName: {
      type: String,
      required: true
    },

    menuKey: {
      type: String,
      required: true,
      unique: true
    },

    path: {
      type: String,
      required: true
    },

    icon: {
      type: String
    },

    allowedRoles: {
      type: [String],
      required: true,
      enum: ["Employee", "Supervisor", "HR"]
    },

    displayOrder: {
      type: Number,
      default: 0
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Menu", menuSchema);

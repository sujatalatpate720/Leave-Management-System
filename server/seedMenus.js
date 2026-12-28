
const mongoose = require("mongoose");
require("dotenv").config();

const Menu = require("./models/Menu");

const menus = [
  // =========================
  // EMPLOYEE + SUPERVISOR MENUS
  // =========================

  {
    menuName: "Apply Leave",
    menuKey: "apply-leave",
    path: "/apply-leave",
    icon: "calendar-plus",
    allowedRoles: ["Employee", "Supervisor"],
    displayOrder: 1
  },
  {
    menuName: "Leave Request",
    menuKey: "leave-request",
    path: "/leave-request",
    icon: "file-text",
    allowedRoles: ["Employee", "Supervisor"],
    displayOrder: 2
  },
  {
    menuName: "Leave Balance",
    menuKey: "leave-balance",
    path: "/leave-balance",
    icon: "wallet",
    allowedRoles: ["Employee", "Supervisor"],
    displayOrder: 3
  },
  {
    menuName: "Holiday Calendar",
    menuKey: "holiday-calendar",
    path: "/holiday-calendar",
    icon: "calendar",
    allowedRoles: ["Employee", "Supervisor"],
    displayOrder: 4
  },
  {
    menuName: "Leave Review",
    menuKey: "leave-review",
    path: "/leave-review",
    icon: "clipboard-check",
    allowedRoles: ["Employee", "Supervisor"],
    displayOrder: 5
  },
  {
    menuName: "Search Employee",
    menuKey: "search-employee",
    path: "/search-employee",
    icon: "search",
    allowedRoles: ["Employee", "Supervisor"],
    displayOrder: 6
  },
  {
    menuName: "Leave History",
    menuKey: "leave-history",
    path: "/leave-history",
    icon: "history",
    allowedRoles: ["Employee", "Supervisor"],
    displayOrder: 7
  },

  // =========================
  // HR MENUS
  // =========================

  {
    menuName: "Integrate Employee Data",
    menuKey: "integrate-employee-data",
    path: "/integrate-employee-data",
    icon: "users",
    allowedRoles: ["HR"],
    displayOrder: 1
  },
  {
    menuName: "Configure Leave",
    menuKey: "configure-leave",
    path: "/configure-leave",
    icon: "settings",
    allowedRoles: ["HR"],
    displayOrder: 2
  },
  {
    menuName: "Integrate Holiday Data",
    menuKey: "integrate-holiday-data",
    path: "/integrate-holiday-data",
    icon: "calendar-days",
    allowedRoles: ["HR"],
    displayOrder: 3
  },
  {
    menuName: "Assign Approver and HR",
    menuKey: "assign-approver-hr",
    path: "/assign-approver-hr",
    icon: "user-check",
    allowedRoles: ["HR"],
    displayOrder: 4
  }
];

// Insert menu records into MongoDB
async function seedMenus() {
  try {
    await mongoose.connect(process.env.MONGODB_URL,{
        dbName: "LeaveManagementDB"
});

    console.log("MongoDB connected for menu seeding");

    // Remove existing menu records
    await Menu.deleteMany({});

    // Insert updated menu records
    await Menu.insertMany(menus);

    console.log("Menu records inserted successfully");
    console.log(`Total menus inserted: ${menus.length}`);

  } catch (error) {
    console.error("Menu seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedMenus();

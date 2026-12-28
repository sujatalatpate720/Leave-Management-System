
const Menu = require("../models/Menu");

const getMenusByRole = async (req, res) => {
  try {
    const { role } = req.query;

    if (!role) {
      return res.status(400).json({
        message: "Role is required"
      });
    }

    const allowedRoles = ["Employee", "Supervisor", "HR"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        message: "Invalid role"
      });
    }

    if (!req.user.roles.includes(role)) {
  return res.status(403).json({
    message: "You are not authorized to access this role's menus"
  });
}

    const menus = await Menu.find({
      allowedRoles: role,
      isActive: true
    })
      .sort({ displayOrder: 1 })
      .select("-__v");

    return res.status(200).json({
      success: true,
      role,
      count: menus.length,
      menus
    });

  } catch (error) {
    console.error("Error fetching menus:", error);

    return res.status(500).json({
      message: "Failed to fetch menus"
    });
  }
};

module.exports = { getMenusByRole };

const UserRole = require("../models/UserRole")

const getUserRole = async (email) => {

    const userRole = await UserRole.findOne({
        email: email.trim().toLowerCase()
    }).select("role -_id");

     const additionalRoles = userRole.map(item => item.role);

  return [...new Set(["Employee", ...additionalRoles])];
};

module.exports = { getUserRole };
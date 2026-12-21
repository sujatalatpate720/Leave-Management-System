
const UserRole = require("../models/UserRole");

const getUserRole = async (email) => {
    const userRoles = await UserRole.find({
        email: email.trim().toLowerCase()
    }).select("role -_id");

    const additionalRoles = userRoles.map(item => item.role);

    return [...new Set(["Employee", ...additionalRoles])];
};

module.exports = { getUserRole };

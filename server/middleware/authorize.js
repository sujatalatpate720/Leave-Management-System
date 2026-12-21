const { getUserRole } = require("../services/roleService");

const authorize = (...allowedRoles) => {

    return async (req, res, next) => {
        try {
            // Get roles from MongoDB
            const roles = await getUserRole(req.user.email);

            // Attach roles to authenticated user
            req.user.roles = roles;

            // Check whether user has required role
            const hasAccess = allowedRoles.some(role =>
                roles.includes(role)
            );

            if (!hasAccess) {
                return res.status(403).json({
                    message: "You do not have permission to access this resource"
                });
            }

            next();

        } catch (error) {
            console.error("Authorization error:", error);

            return res.status(500).json({
                message: "Unable to verify user permissions"
            });
        }
    };
};

module.exports = authorize;

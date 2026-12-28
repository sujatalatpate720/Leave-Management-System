
const { getUserRole } = require("../services/roleService");

const login = async (req, res) => {
    try {
        const { oid, email, tenantId } = req.user;

        const roles = await getUserRole(email);

        res.status(200).json({
            message: "Login successful",
            user: {
                oid,
                email,
                tenantId,
                roles
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { login };

const {getUserRole} = require("../services/roleService");

const login = async (req, res) => {
    try {
        const {oid, email, tenantId} = req.user;

        const role = await getUserRole(email);

        res.status(200).json({
            message: "Login successful",
            user: {
                oid,
                email,
                tenantId,
                role
            }
        });
    }
    catch(error)
    {
         res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
}

module.exports = {login};
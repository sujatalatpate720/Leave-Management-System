
const { createRemoteJWKSet, jwtVerify } = require("jose");

const allowedDomain = "rightleft.ai";

// Cache Microsoft signing keys
let jwks = null;
let jwksTenantId = null;

const getJwks = (tenantId) => {
    if (!jwks || jwksTenantId !== tenantId) {
        jwks = createRemoteJWKSet(
            new URL(
                `https://login.microsoftonline.com/${tenantId}/discovery/v2.0/keys`
            )
        );

        jwksTenantId = tenantId;
    }

    return jwks;
};

const authenticate = async (req, res, next) => {
    try {
        // Read environment variables when the request arrives
        const tenantId = process.env.ENTRA_TENANT_ID;
        const apiClientId = process.env.ENTRA_API_CLIENT_ID;

        if (!tenantId || !apiClientId) {
            console.error("Entra authentication configuration is missing");

            return res.status(500).json({
                message: "Server authentication configuration missing"
            });
        }

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access token is missing"
            });
        }

        const token = authHeader.substring(7).trim();

        if (!token) {
            return res.status(401).json({
                message: "Access token is missing"
            });
        }

        // Validate Microsoft access token
        const { payload } = await jwtVerify(token, getJwks(tenantId), {
            issuer: [
                `https://login.microsoftonline.com/${tenantId}/v2.0`,
                `https://sts.windows.net/${tenantId}/`
            ],
            audience: [
                apiClientId,
                `api://${apiClientId}`
            ]
        });

        // Verify tenant
        if (payload.tid !== tenantId) {
            return res.status(403).json({
                message: "Access denied. Unauthorized organization."
            });
        }

        // Verify API permission
        const scopes = (payload.scp || "").split(" ");

        if (!scopes.includes("access_as_user")) {
            return res.status(403).json({
                message: "Required API permission is missing"
            });
        }

        // Get authenticated user's email
        const email = (
            payload.preferred_username ||
            payload.email ||
            payload.upn ||
            payload.unique_name ||
            ""
        ).trim().toLowerCase();

        if (!email || !email.includes("@")) {
            return res.status(403).json({
                message: "User email is unavailable"
            });
        }

        // Allow only rightleft.ai employees
        const emailDomain = email.split("@").pop();

        if (emailDomain !== allowedDomain) {
            return res.status(403).json({
                message: "Access denied. Only rightleft.ai employees can access this application."
            });
        }

        if (!payload.oid) {
            return res.status(401).json({
                message: "User identity is missing"
            });
        }

        req.user = {
            oid: payload.oid,
            tenantId: payload.tid,
            email
        };

        next();

    } catch (error) {
        console.error("Authentication error:", error.message);

        return res.status(401).json({
            message: "Invalid or expired Microsoft access token"
        });
    }
};

module.exports = authenticate;

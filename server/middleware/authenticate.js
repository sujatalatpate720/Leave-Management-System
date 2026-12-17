const {createRemoteJWKSet, jwtVerify} = require("jose")

const tenantId = process.env.ENTRA_TENANT_ID;
const apiClientId = process.env.ENTRA_API_CLIENT_ID;

const allowedDomain = "rightleft.ai";

const issuer = `https://login.microsoftonline.com/${tenantId}/v2.0`;

const jwks = createRemoteJWKSet(
    new URL(
        `https://login.microsoftonline.com/${tenantId}/discovery/v2.0/keys`
    )
);

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access token is missing"
      });
    }

    const token = authHeader.split(" ")[1];

    const { payload } = await jwtVerify(token, jwks, {
      issuer,
      audience: apiClientId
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
      ""
    ).trim().toLowerCase();

    if (!email) {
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
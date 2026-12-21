
const { createRemoteJWKSet, jwtVerify } = require("jose");
 
const allowedDomain = "rightleft.ai";
 
// Build the JWKS lazily, so .env is already loaded when first used
let jwks = null;
const getJwks = (tenantId) => {
  if (!jwks) {
    jwks = createRemoteJWKSet(
      new URL(`https://login.microsoftonline.com/${tenantId}/discovery/v2.0/keys`)
    );
  }
  return jwks;
};
 
const authenticate = async (req, res, next) => {
  try {
    // Read env values at request time, not at file load time
    const tenantId = process.env.ENTRA_TENANT_ID;
    const apiClientId = process.env.ENTRA_API_CLIENT_ID;
 
    if (!tenantId || !apiClientId) {
      console.error("Authentication error: ENTRA_TENANT_ID or ENTRA_API_CLIENT_ID not loaded");
      return res.status(500).json({ message: "Server auth configuration missing" });
    }
 
    const authHeader = req.headers.authorization;
 
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access token is missing"
      });
    }
 
    const token = authHeader.split(" ")[1];
 
    // Accept both v1 and v2 Microsoft access tokens
    const { payload } = await jwtVerify(token, getJwks(tenantId), {
      issuer: [
        `https://sts.windows.net/${tenantId}/`,
        `https://login.microsoftonline.com/${tenantId}/v2.0`
      ],
      audience: [
        `api://${apiClientId}`,
        apiClientId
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
 
    // Get authenticated user's email (v2: preferred_username, v1: upn / unique_name)
    const email = (
      payload.preferred_username ||
      payload.email ||
      payload.upn ||
      payload.unique_name ||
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
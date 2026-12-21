const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const {login} = require("../controllers/authController");
const authorize = require( "../middleware/authorize");

router.get("/login", authenticate, login);

// Only HR users
router.get(
    "/hr-dashboard",
    authenticate,
    authorize("HR"),
    (req, res) => {
        res.json({ message: "HR access granted" });
    }
);

// Only Supervisors
router.get(
    "/supervisor-dashboard",
    authenticate,
    authorize("Supervisor"),
    (req, res) => {
        res.json({ message: "Supervisor access granted" });
    }
);

module.exports = router;
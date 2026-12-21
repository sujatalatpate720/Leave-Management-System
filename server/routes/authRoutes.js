
const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const { login } = require("../controllers/authController");

router.get("/login", authenticate, login);

module.exports = router;

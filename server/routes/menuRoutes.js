const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const authorize = require("../middleware/authorize");

const {
  getMenusByRole
} = require("../controllers/menuController");

router.get(
  "/",
  authenticate,
  authorize("Employee", "Supervisor", "HR"),
  getMenusByRole
);

module.exports = router;

const express = require("express");

const router = express.Router();

const {
  getMenusByRole
} = require("../controllers/menuController");

router.get("/", getMenusByRole);

module.exports = router;

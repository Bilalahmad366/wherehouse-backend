const express = require("express");
const router = express.Router();
const { getFullDashboardSummary } = require("../controllers/dashboard.controller");

const verifyToken = require("../middlewares/verifyToken");
router.get("/", verifyToken, getFullDashboardSummary);

module.exports = router;

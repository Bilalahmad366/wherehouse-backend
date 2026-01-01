const express = require("express");
const router = express.Router();
const unitController = require("../controllers/unit.controller");
const verifyToken  = require("../middlewares/verifyToken");

router.post("/add", verifyToken, unitController.addUnit);
router.put("/update/:id", verifyToken, unitController.updateUnit);
router.delete("/delete/:id", verifyToken, unitController.deleteUnit);
router.get("/all", verifyToken, unitController.getAllUnits);

module.exports = router;

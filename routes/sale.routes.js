const express = require("express");
const router = express.Router();
const {
  createSale,
  getAllSales,
  getSaleById,
  updateSale,
  deleteSale
} = require("../controllers/sale.controller");
const verifyToken = require("../middlewares/verifyToken");

router.post("/", verifyToken, createSale);
router.get("/", verifyToken, getAllSales);
router.get("/:id", verifyToken, getSaleById);
router.put("/:id", verifyToken, updateSale);
router.delete("/:id", verifyToken, deleteSale);
module.exports = router;

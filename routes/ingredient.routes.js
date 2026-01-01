const express = require("express");
const router = express.Router();
const ingredientController = require("../controllers/ingredient.controller");
const verifyToken = require("../middlewares/verifyToken");

router.get("/", verifyToken, ingredientController.getAllIngredients);
router.get("/:id", verifyToken, ingredientController.getIngredientById);
router.post("/", verifyToken, ingredientController.addIngredient);
router.put("/:id", verifyToken, ingredientController.updateIngredient);
router.patch("/:id/stock", verifyToken, ingredientController.updateStock);
router.delete("/delete/:id", verifyToken, ingredientController.deleteStock);

module.exports = router;

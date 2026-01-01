const express = require("express");
const router = express.Router();

const {
  addMenu,
  getAllMenus,
  updateMenu,
  toggleMenuStatus,
  deleteMenu,
  getMenu
} = require("../controllers/menu.controller");
const verifyToken = require("../middlewares/verifyToken");
router.post("/", verifyToken, addMenu);
router.get("/", verifyToken, getAllMenus);
router.get("/:id", verifyToken, getMenu);
router.put("/:id", verifyToken, updateMenu);
router.patch("/:id/toggle-status", verifyToken, toggleMenuStatus);
router.delete("/:id", verifyToken, deleteMenu);

module.exports = router;

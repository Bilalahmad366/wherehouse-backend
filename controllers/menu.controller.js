const Menu = require("../models/menu");
const Unit = require("../models/unit");
const Ingredient = require("../models/ingredient");


exports.addMenu = async (req, res) => {
  try {
    const { name, salePrice, ingredients } = req.body;

    if (!name || !salePrice || !ingredients?.length) {
      return res.status(400).json({
        success: false,
        message: "Name, salePrice and ingredients are required",
      });
    }

    let totalIngredientCost = 0;
    const ingredientSnapshots = [];

    for (const ing of ingredients) {
      const ingredient = await Ingredient.findById(ing.ingredientId);
      const menuUnit = await Unit.findById(ing.unit);
      const ingredientUnit = await Unit.findById(ingredient.unit);

      if (!ingredient || !menuUnit || !ingredientUnit) {
        return res.status(400).json({ message: "Invalid ingredient/unit" });
      }

      const conversion =
        menuUnit.conversionValue / ingredientUnit.conversionValue;

      const quantityInBaseUnit = ing.quantity * conversion;
      const cost = quantityInBaseUnit * ingredient.costPrice;

      totalIngredientCost += cost;

      ingredientSnapshots.push({
        ingredientId: ingredient._id,
        name: ingredient.name,

        unit: menuUnit._id,
        unitName: menuUnit.name,

        quantity: ing.quantity,
        quantityInBaseUnit,
        costPrice: ingredient.costPrice,
        totalCost: cost,
      });
    }

    const profit = salePrice - totalIngredientCost;

    const menu = await Menu.create({
      name,
      salePrice,
      ingredients: ingredientSnapshots,
      totalIngredientCost,
      profit,
    });

    res.status(201).json({
      success: true,
      message: "Menu created successfully",
      data: menu,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to create menu" });
  }
};
exports.getAllMenus = async (req, res) => {
  const menus = await Menu.find().sort({ createdAt: -1 });
  res.json({ success: true, data: menus });
};

exports.getMenu = async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id).populate(
      "ingredients.ingredientId" )
    if (!menu)
      return res
        .status(404)
        .json({ success: false, message: "menu not found" });
    res.json({ success: true, menu });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


exports.updateMenu = async (req, res) => {
  try {
    const { name, salePrice, ingredients } = req.body;

    let totalIngredientCost = 0;
    const ingredientSnapshots = [];

    for (const ing of ingredients) {
      const ingredient = await Ingredient.findById(ing.ingredientId);
      const menuUnit = await Unit.findById(ing.unit);
      const ingredientUnit = await Unit.findById(ingredient.unit);

      const conversion =
        menuUnit.conversionValue / ingredientUnit.conversionValue;

      const quantityInBaseUnit = ing.quantity * conversion;
      const cost = quantityInBaseUnit * ingredient.costPrice;

      totalIngredientCost += cost;

      ingredientSnapshots.push({
        ingredientId: ingredient._id,
        name: ingredient.name,

        unit: menuUnit._id,
        unitName: menuUnit.name,

        quantity: ing.quantity,
        quantityInBaseUnit,
        costPrice: ingredient.costPrice,
        totalCost: cost,
      });
    }

    const profit = salePrice - totalIngredientCost;

    const menu = await Menu.findByIdAndUpdate(
      req.params.id,
      {
        name,
        salePrice,
        ingredients: ingredientSnapshots,
        totalIngredientCost,
        profit,
      },
      { new: true }
    );

    res.json({ success: true, message: "Menu updated", data: menu });
  } catch (err) {
    res.status(500).json({ success: false, message: "Update failed" });
  }
};


exports.toggleMenuStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const menu = await Menu.findById(id);

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found",
      });
    }

    menu.isActive = !menu.isActive;
    await menu.save();

    res.json({
      success: true,
      message: `Menu item ${menu.isActive ? "activated" : "disabled"}`,
      data: menu,
    });
  } catch (error) {
    console.error("Toggle Menu Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to change menu status",
    });
  }
};

exports.deleteMenu = async (req, res) => {
  try {
    const { id } = req.params;

    const menu = await Menu.findByIdAndDelete(id);

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found",
      });
    }

    res.json({
      success: true,
      message: "Menu item deleted",
    });
  } catch (error) {
    console.error("Delete Menu Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete menu item",
    });
  }
};

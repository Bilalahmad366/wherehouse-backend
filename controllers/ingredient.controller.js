const Ingredient = require("../models/ingredient");
const Unit = require("../models/unit");

// Get all ingredients with unit populated
exports.getAllIngredients = async (req, res) => {
  try {
    const ingredients = await Ingredient.find({ isActive: true }).populate(
      "unit"
    );
    res.json({ success: true, ingredients });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get single ingredient by ID
exports.getIngredientById = async (req, res) => {
  try {
    const ingredient = await Ingredient.findById(req.params.id).populate(
      "unit"
    );
    if (!ingredient)
      return res
        .status(404)
        .json({ success: false, message: "Ingredient not found" });
    res.json({ success: true, ingredient });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Add new ingredient
exports.addIngredient = async (req, res) => {
  try {
    const { name, unit, stock, costPrice, description } = req.body;
    const unitId = await Unit.findById(unit);
    if (!unitId)
      return res
        .status(404)
        .json({ success: false, message: "Unit not found" });

    const ingredient = new Ingredient({
      name,
      unit: unitId._id,
      stock: stock || 0,
      costPrice: costPrice || 0,
      description,
    });

    await ingredient.save();
    res.json({ success: true, message: "Ingredient added", ingredient });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update ingredient details
exports.updateIngredient = async (req, res) => {
  try {
    const { name, unit, costPrice, description, isActive } =
      req.body;

    const ingredient = await Ingredient.findById(req.params.id);
    if (!ingredient)
      return res
        .status(404)
        .json({ success: false, message: "Ingredient not found" });

    if (name) ingredient.name = name;
    if (unit) {
      const unitId = await Unit.findById(unit);
      if (!unitId)
        return res
          .status(404)
          .json({ success: false, message: "Unit not found" });
      ingredient.unit = unitId._id;
    }
    if (costPrice !== undefined) ingredient.costPrice = costPrice;
    if (description !== undefined) ingredient.description = description;
    if (isActive !== undefined) ingredient.isActive = isActive;

    await ingredient.save();
    res.json({ success: true, message: "Ingredient updated", ingredient });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update stock (add or deduct) with unit conversion
exports.updateStock = async (req, res) => {
  try {
    const { quantity, unitId, action } = req.body; // action: 'add' or 'deduct'

    const ingredient = await Ingredient.findById(req.params.id).populate(
      "unit"
    );
    if (!ingredient)
      return res
        .status(404)
        .json({ success: false, message: "Ingredient not found" });

    let finalQty = quantity;

    // If unitId provided, convert to ingredient base unit
    if (unitId && unitId != ingredient.unit._id.toString()) {
      const newUnit = await Unit.findById(unitId);
      if (!newUnit)
        return res
          .status(404)
          .json({ success: false, message: "Unit not found" });

      // Convert to ingredient base unit
      finalQty =
        quantity * (newUnit.conversionValue / ingredient.unit.conversionValue);
    }

    if (action === "add") ingredient.stock += finalQty;
    else if (action === "deduct") {
      if (ingredient.stock < finalQty)
        return res
          .status(400)
          .json({ success: false, message: "Not enough stock" });
      ingredient.stock -= finalQty;
    } else {
      return res
        .status(400)
        .json({ success: false, message: "Invalid action" });
    }

    await ingredient.save();
    res.json({
      success: true,
      message: "Stock updated",
      stock: ingredient.stock,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteStock = async (req, res) => {
  try {
    const { id } = req.params;

    const ingredient = await Ingredient.findById(id);
    if (!ingredient) {
      return res.status(404).json({ message: "ingredient not found" });
    }


    await Ingredient.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Ingredient deleted successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};
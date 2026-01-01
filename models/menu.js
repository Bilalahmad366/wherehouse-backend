const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    salePrice: { type: Number, required: true },

    ingredients: [
      {
        ingredientId: mongoose.Schema.Types.ObjectId,
        name: String,

        unit: mongoose.Schema.Types.ObjectId,
        unitName: String,

        quantity: Number,                // as entered
        quantityInBaseUnit: Number,       // calculated
        costPrice: Number,                // snapshot
        totalCost: Number,                // quantityInBaseUnit * costPrice
      },
    ],

    totalIngredientCost: Number,
    profit: Number,

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Menu", menuSchema);

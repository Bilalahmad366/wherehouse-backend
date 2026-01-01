const mongoose = require("mongoose");
const Unit = require("./unit"); // aapka existing Unit model

const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },

  unit: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Unit",
    required: true,
  },
  stock: {
    type: Number,
    default: 0, // quantity in base unit
  },
  costPrice: {
    type: Number,
    default: 0,
  },
  description: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("Ingredient", ingredientSchema);

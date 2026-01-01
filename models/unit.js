const mongoose = require("mongoose");

const UnitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true, // kg, liter, pcs, dozen, box
  },
  type: {
    type: String,
    enum: ["weight", "volume", "count"], // type of unit
    required: true,
  },
  baseUnit: {
    type: String,
    required: true, // e.g., kg, liter, pcs
  },
  conversionValue: {
    type: Number,
    default: 1,
    // how much 1 unit equals in base unit
    // example: 1 dozen = 12 pcs → conversionValue = 12
    // 1 box = 24 pcs → conversionValue = 24
    // 1 g = 0.001 kg → conversionValue = 0.001
  },
  description: {
    type: String,
  },
  isEditableByUser: {
    type: Boolean,
    default: false,
    // true → user can define new units like custom box/carton
  },
}, { timestamps: true });

module.exports = mongoose.model("Unit", UnitSchema);


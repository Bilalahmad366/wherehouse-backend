const mongoose = require("mongoose");
const Unit = require("../models/unit");
const connectDB = require("../config/db");
require("dotenv").config();

const units = [
  {
    name: "kg",
    type: "weight",
    baseUnit: "kg",
    conversionValue: 1,
    description: "Weight in kilogram",
  },
  {
    name: "g",
    type: "weight",
    baseUnit: "kg",
    conversionValue: 0.001,
    description: "Weight in grams",
  },
  {
    name: "liter",
    type: "volume",
    baseUnit: "liter",
    conversionValue: 1,
    description: "Volume in liters",
  },
  {
    name: "ml",
    type: "volume",
    baseUnit: "liter",
    conversionValue: 0.001,
    description: "Volume in milliliters",
  },
  {
    name: "pcs",
    type: "count",
    baseUnit: "pcs",
    conversionValue: 1,
    description: "Piece count",
  },
  {
    name: "dozen",
    type: "count",
    baseUnit: "pcs",
    conversionValue: 12,
    description: "12 pcs per dozen",
  },
  {
    name: "box",
    type: "count",
    baseUnit: "pcs",
    conversionValue: 24,
    description: "Default 1 box is equal to 24 pcs",
    isEditableByUser: true,
  },
  {
    name: "carton",
    type: "count",
    baseUnit: "pcs",
    conversionValue: 12,
    description: "Default 1 carton is equal 12 pcs",
    isEditableByUser: true,
  },
  {
    name: "packet",
    type: "count",
    baseUnit: "pcs",
    conversionValue: 1,
    description: "1 packet is equal 1 pcs",
    isEditableByUser: true,
  },
];

const seedUnits = async () => {
  try {
    connectDB();

    for (let u of units) {
      const exists = await Unit.findOne({ name: u.name });
      if (!exists) {
        await Unit.create(u);
        console.log(`Seeded Unit: ${u.name}`);
      } else {
        console.log(`Unit already exists: ${u.name}`);
      }
    }

    console.log("Unit Seeder Completed");
    process.exit(0);
  } catch (err) {
    console.error("Seeder Error:", err);
    process.exit(1);
  }
};

seedUnits();

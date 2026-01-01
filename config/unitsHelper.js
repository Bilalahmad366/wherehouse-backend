const units = [
  { name: "kg", type: "weight", baseUnit: "kg", conversionValue: 1, description: "Weight in kilogram" },
  { name: "g", type: "weight", baseUnit: "kg", conversionValue: 0.001, description: "Weight in grams" },
  { name: "liter", type: "volume", baseUnit: "liter", conversionValue: 1, description: "Volume in liters" },
  { name: "ml", type: "volume", baseUnit: "liter", conversionValue: 0.001, description: "Volume in milliliters" },
  { name: "pcs", type: "count", baseUnit: "pcs", conversionValue: 1, description: "Piece count" },
  { name: "dozen", type: "count", baseUnit: "pcs", conversionValue: 12, description: "12 pcs per dozen" },
  { name: "box", type: "count", baseUnit: "pcs", conversionValue: 24, description: "Default 1 box = 24 pcs", isEditableByUser: true },
  { name: "carton", type: "count", baseUnit: "pcs", conversionValue: 12, description: "Default 1 carton = 12 pcs", isEditableByUser: true },
  { name: "packet", type: "count", baseUnit: "pcs", conversionValue: 1, description: "1 packet = 1 pcs", isEditableByUser: true },
];

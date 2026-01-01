const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  menuId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Menu",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },

}, { timestamps: true });

module.exports = mongoose.model("Sale", saleSchema);

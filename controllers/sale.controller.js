const Sale = require("../models/sale");
const Menu = require("../models/menu");

/* CREATE SALE */
exports.createSale = async (req, res) => {
  try {
    const { menuId, quantity } = req.body;

    if (!menuId || !quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "menuId and valid quantity are required",
      });
    }

    const menu = await Menu.findById(menuId);
    if (!menu || !menu.isActive) {
      return res.status(404).json({
        success: false,
        message: "Menu not found or inactive",
      });
    }

    const totalAmount = menu.salePrice * quantity;
    const totalCost = menu.totalIngredientCost * quantity;
    const profit = totalAmount - totalCost;

    const sale = await Sale.create({ menuId, quantity });

    res.status(201).json({
      success: true,
      message: "Sale created successfully",
      data: {
        _id: sale._id,
        menu: {
          _id: menu._id,
          name: menu.name,
          salePrice: menu.salePrice,
        },
        quantity,
        totalAmount,
        totalCost,
        profit,
        createdAt: sale.createdAt,
      },
    });
  } catch (err) {
    console.error("Create Sale Error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to create sale",
    });
  }
};

/* GET ALL SALES */
exports.getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find().populate("menuId").sort({ createdAt: -1 });
    const result = sales.map(sale => {
      const menu = sale.menuId;
      const totalAmount = menu.salePrice * sale.quantity;
      const totalCost = menu.totalIngredientCost * sale.quantity;
      const profit = totalAmount - totalCost;

      return {
        _id: sale._id,
        menu: {
          _id: menu._id,
          name: menu.name,
          salePrice: menu.salePrice,
        },
        quantity: sale.quantity,
        totalAmount,
        totalCost,
        profit,
        createdAt: sale.createdAt,
      };
    });

    res.json({ success: true, data: result });
  } catch (err) {
    console.error("Get Sales Error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch sales" });
  }
};

/* GET SALE BY ID */
exports.getSaleById = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id).populate("menuId");
    if (!sale) return res.status(404).json({ success: false, message: "Sale not found" });

    const menu = sale.menuId;
    res.json({
      success: true,
      data: {
        _id: sale._id,
        menu: {
          _id: menu._id,
          name: menu.name,
          salePrice: menu.salePrice,
        },
        quantity: sale.quantity,
        totalAmount: menu.salePrice * sale.quantity,
        totalCost: menu.totalIngredientCost * sale.quantity,
        profit: menu.salePrice * sale.quantity - menu.totalIngredientCost * sale.quantity,
        createdAt: sale.createdAt,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* UPDATE SALE */
exports.updateSale = async (req, res) => {
  try {
    const { menuId, quantity } = req.body;
    const { id } = req.params;

    if (!menuId || !quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "menuId and valid quantity are required",
      });
    }

    const menu = await Menu.findById(menuId);
    if (!menu || !menu.isActive) {
      return res.status(404).json({
        success: false,
        message: "Menu not found or inactive",
      });
    }

    const sale = await Sale.findByIdAndUpdate(
      id,
      { menuId, quantity },
      { new: true }
    );
    if (!sale) return res.status(404).json({ success: false, message: "Sale not found" });

    const totalAmount = menu.salePrice * quantity;
    const totalCost = menu.totalIngredientCost * quantity;
    const profit = totalAmount - totalCost;

    res.json({
      success: true,
      message: "Sale updated successfully",
      data: {
        _id: sale._id,
        menu: {
          _id: menu._id,
          name: menu.name,
          salePrice: menu.salePrice,
        },
        quantity,
        totalAmount,
        totalCost,
        profit,
        updatedAt: sale.updatedAt,
      },
    });
  } catch (err) {
    console.error("Update Sale Error:", err);
    res.status(500).json({ success: false, message: "Failed to update sale" });
  }
};

/* DELETE SALE */
exports.deleteSale = async (req, res) => {
  try {
    const { id } = req.params;
    const sale = await Sale.findByIdAndDelete(id);
    if (!sale) return res.status(404).json({ success: false, message: "Sale not found" });

    res.json({ success: true, message: "Sale deleted successfully" });
  } catch (err) {
    console.error("Delete Sale Error:", err);
    res.status(500).json({ success: false, message: "Failed to delete sale" });
  }
};

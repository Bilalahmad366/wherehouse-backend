const Sale = require("../models/sale");
const Menu = require("../models/menu");
const mongoose = require("mongoose");

/**
 * 📊 Full Dashboard Summary API
 */
exports.getFullDashboardSummary = async (req, res) => {
  try {
    const sales = await Sale.find().populate("menuId");

    let totalOrders = 0;
    let totalSalesAmount = 0;
    let totalCost = 0;
    let totalProfit = 0;

    const topMenusMap = {}; // track top selling menus

    // Aggregators for periods
    const dailyMap = {};
    const weeklyMap = {};
    const monthlyMap = {};
    const yearlyMap = {};

    sales.forEach(sale => {
      const menu = sale.menuId;
      if (!menu) return;

      const saleAmount = menu.salePrice * sale.quantity;
      const costAmount = menu.totalIngredientCost * sale.quantity;
      const profit = saleAmount - costAmount;

      totalOrders += 1;
      totalSalesAmount += saleAmount;
      totalCost += costAmount;
      totalProfit += profit;

      // Top selling menus
      if (topMenusMap[menu._id]) {
        topMenusMap[menu._id].quantity += sale.quantity;
        topMenusMap[menu._id].totalSales += saleAmount;
      } else {
        topMenusMap[menu._id] = {
          _id: menu._id,
          name: menu.name,
          quantity: sale.quantity,
          totalSales: saleAmount,
        };
      }

      const date = new Date(sale.createdAt);

      // DAILY
      const dayKey = date.toISOString().split("T")[0]; // YYYY-MM-DD
      dailyMap[dayKey] = (dailyMap[dayKey] || 0) + saleAmount;

      // WEEKLY (ISO Week)
      const startOfWeek = new Date(date);
      startOfWeek.setDate(date.getDate() - date.getDay()); // Sunday
      const weekKey = startOfWeek.toISOString().split("T")[0];
      weeklyMap[weekKey] = (weeklyMap[weekKey] || 0) + saleAmount;

      // MONTHLY
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      monthlyMap[monthKey] = (monthlyMap[monthKey] || 0) + saleAmount;

      // YEARLY
      const yearKey = `${date.getFullYear()}`;
      yearlyMap[yearKey] = (yearlyMap[yearKey] || 0) + saleAmount;
    });

    // Sort top menus
    const topMenus = Object.values(topMenusMap)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    res.json({
      success: true,
      data: {
        totalOrders,
        totalSalesAmount,
        totalCost,
        totalProfit,
        topMenus,
        dailySales: Object.entries(dailyMap).map(([date, total]) => ({ date, total })),
        weeklySales: Object.entries(weeklyMap).map(([week, total]) => ({ week, total })),
        monthlySales: Object.entries(monthlyMap).map(([month, total]) => ({ month, total })),
        yearlySales: Object.entries(yearlyMap).map(([year, total]) => ({ year, total })),
      },
    });
  } catch (err) {
    console.error("Full Dashboard Error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch full dashboard summary",
    });
  }
};

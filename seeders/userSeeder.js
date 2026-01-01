require("dotenv").config();
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const User = require("../models/user");

const seedAdmin = async () => {
  try {
    await connectDB();
    const adminPassword = await bcrypt.hash("adminControl", 10);
    await User.create({
      name: "Admin",
      email: "admin@wherehouse.com",
      password: adminPassword,
    });

    console.log("✅  admin seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeder error:", error);
    process.exit(1);
  }
};

seedAdmin();

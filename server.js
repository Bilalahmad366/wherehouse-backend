const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorHandler");

dotenv.config();
const app = express();
connectDB();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("where house system is running");
});

app.use("/api/auth", require("./auth/authRoutes"));
app.use("/api/units", require("./routes/unit.routes"));
app.use("/api/ingredient", require("./routes/ingredient.routes"));
app.use("/api/menu", require("./routes/menu.routes"));
app.use("/api/sales", require("./routes/sale.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));

app.use(errorHandler);
const PORT = process.env.PORT || 8000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth");
const stockRoutes = require("./routes/stocks");
const tradeRoutes = require("./routes/trade");
const Stock = require("./models/Stock");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/stocks", stockRoutes);
app.use("/api/trade", tradeRoutes);

// Simulate live market movement every 5 seconds
async function tickPrices() {
  const stocks = await Stock.find();
  await Promise.all(
    stocks.map((s) => {
      const change = (Math.random() - 0.5) * 0.02; // +/- 1%
      s.prevPrice = s.price;
      s.price = Math.max(1, +(s.price * (1 + change)).toFixed(2));
      return s.save();
    })
  );
}

const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/trading")
  .then(() => {
    console.log("MongoDB connected");
    setInterval(() => tickPrices().catch(console.error), 5000);
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  });

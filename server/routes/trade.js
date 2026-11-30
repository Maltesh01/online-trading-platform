const express = require("express");
const User = require("../models/User");
const Stock = require("../models/Stock");
const Order = require("../models/Order");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

router.post("/", async (req, res) => {
  try {
    const { symbol, type, quantity } = req.body;
    const qty = Number(quantity);
    if (!["BUY", "SELL"].includes(type) || !Number.isInteger(qty) || qty < 1)
      return res.status(400).json({ message: "Valid type and whole-number quantity required" });

    const stock = await Stock.findOne({ symbol: String(symbol).toUpperCase() });
    if (!stock) return res.status(404).json({ message: "Stock not found" });

    const user = await User.findById(req.userId);
    const cost = +(stock.price * qty).toFixed(2);
    const holding = user.holdings.find((h) => h.symbol === stock.symbol);

    if (type === "BUY") {
      if (user.balance < cost) return res.status(400).json({ message: "Insufficient balance" });
      user.balance = +(user.balance - cost).toFixed(2);
      if (holding) {
        const total = holding.quantity + qty;
        holding.avgPrice = +((holding.avgPrice * holding.quantity + cost) / total).toFixed(2);
        holding.quantity = total;
      } else {
        user.holdings.push({ symbol: stock.symbol, quantity: qty, avgPrice: stock.price });
      }
    } else {
      if (!holding || holding.quantity < qty)
        return res.status(400).json({ message: "Not enough shares to sell" });
      user.balance = +(user.balance + cost).toFixed(2);
      holding.quantity -= qty;
      if (holding.quantity === 0)
        user.holdings = user.holdings.filter((h) => h.symbol !== stock.symbol);
    }

    await user.save();
    const order = await Order.create({ user: user._id, symbol: stock.symbol, type, quantity: qty, price: stock.price });
    res.status(201).json({ order, balance: user.balance, holdings: user.holdings });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get("/orders", async (req, res) => {
  res.json(await Order.find({ user: req.userId }).sort("-createdAt").limit(50));
});

module.exports = router;

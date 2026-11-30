const express = require("express");
const Stock = require("../models/Stock");

const router = express.Router();

router.get("/", async (_req, res) => {
  res.json(await Stock.find().sort("symbol"));
});

router.get("/:symbol", async (req, res) => {
  const stock = await Stock.findOne({ symbol: req.params.symbol.toUpperCase() });
  if (!stock) return res.status(404).json({ message: "Stock not found" });
  res.json(stock);
});

module.exports = router;

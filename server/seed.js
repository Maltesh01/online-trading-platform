require("dotenv").config();
const mongoose = require("mongoose");
const Stock = require("./models/Stock");

const stocks = [
  { symbol: "RELIANCE", name: "Reliance Industries", price: 2900 },
  { symbol: "TCS", name: "Tata Consultancy Services", price: 3850 },
  { symbol: "INFY", name: "Infosys", price: 1500 },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: 1650 },
  { symbol: "ICICIBANK", name: "ICICI Bank", price: 1120 },
  { symbol: "WIPRO", name: "Wipro", price: 480 },
  { symbol: "ITC", name: "ITC Limited", price: 430 },
  { symbol: "SBIN", name: "State Bank of India", price: 780 },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/trading");
  await Stock.deleteMany();
  await Stock.insertMany(stocks.map((s) => ({ ...s, prevPrice: s.price })));
  console.log(`Seeded ${stocks.length} stocks`);
  process.exit(0);
})();

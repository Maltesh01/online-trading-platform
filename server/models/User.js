const mongoose = require("mongoose");

const holdingSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    avgPrice: { type: Number, required: true },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    balance: { type: Number, default: 100000 }, // virtual starting cash
    holdings: [holdingSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);

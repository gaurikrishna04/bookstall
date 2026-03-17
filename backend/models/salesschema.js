const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  book: String,
  customer: String,
  quantity: Number,
  price: Number,
  total: Number,
}, { timestamps: true });

// Fix: Check if model exists before defining
module.exports = mongoose.models.Sale || mongoose.model("Sale", saleSchema);
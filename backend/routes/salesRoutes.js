const express = require("express");
const router = express.Router();
const Sale = require("../models/salesSchema");

// GET all sales
router.get("/", async (req, res) => {
  try {
    const sales = await Sale.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, sales });
  } catch (err) {
    console.error("Get sales error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch sales" });
  }
});

// ADD a sale
router.post("/", async (req, res) => {
  try {
    const { book, customer, quantity, price } = req.body;
    const total = quantity * price;

    const newSale = new Sale({ book, customer, quantity, price, total });
    await newSale.save();

    res.status(201).json({ success: true, sale: newSale });
  } catch (err) {
    console.error("Add sale error:", err);
    res.status(500).json({ success: false, message: "Failed to add sale" });
  }
});

module.exports = router;
const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();
const Customer = require("../models/customerschema");

// ------------------- Register Customer -------------------
router.post("/register", async (req, res) => {
  try {
    const { name, email, phonenumber, password } = req.body;

    if (!name || !email || !phonenumber || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const existing = await Customer.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newCustomer = new Customer({
      name,                   // <-- use 'name' from form
      email,
      phonenumber,
      password: hashedPassword,
      status: "pending",
    });

    await newCustomer.save();

    res.status(201).json({
      success: true,
      message: "Customer registered successfully",
      user: {
        _id: newCustomer._id,
        name: newCustomer.name,
        email: newCustomer.email,
        role: newCustomer.role,
        status: newCustomer.status,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ success: false, message: "Registration failed" });
  }
});

// ------------------- Get All Customers -------------------
router.get("/", async (req, res) => {
  try {
    // Make sure to select all fields you need
    const customers = await Customer.find({}, "_id name email phonenumber status role");
    res.json(customers);
  } catch (error) {
    console.error("Fetch customers error:", error);
    res.status(500).json({ message: "Error fetching customers" });
  }
});

// ------------------- Update Status -------------------
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Customer.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Customer not found" });
    res.json(updated);
  } catch (error) {
    console.error("Update status error:", error);
    res.status(500).json({ message: "Failed to update status" });
  }
});

module.exports = router;
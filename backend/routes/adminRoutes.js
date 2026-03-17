const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();
const Admin = require("../models/adminschema");

// Admin Login
router.post("/login", async (req, res) => {
  try {
    const admin = await Admin.findOne({ email: req.body.email });
    

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    console.log("Entered password:", req.body.password);
console.log("DB password:", admin.password);

const isMatch = await bcrypt.compare(req.body.password, admin.password);
console.log("Password match:", isMatch);


    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.json({
      success: true,
      message: "Admin login successful",
      user: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: "admin",
      },
    });

  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
});

module.exports = router;
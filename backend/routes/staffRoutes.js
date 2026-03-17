const express = require("express");
const router = express.Router();
const Staff = require("../models/staffschema");

router.get("/", async (req, res) => {
  const staffs = await Staff.find();
  res.json({ staffs });
});

router.post("/", async (req, res) => {
  const newStaff = new Staff(req.body);
  await newStaff.save();
  res.json({ message: "Staff added" });
});

router.delete("/:id", async (req, res) => {
  await Staff.findByIdAndDelete(req.params.id);
  res.json({ message: "Staff deleted" });
});

module.exports = router;
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import Routes
const adminRoutes = require("./routes/adminRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const bookRoutes = require("./routes/bookRoutes");
const salesRoutes = require("./routes/salesRoutes");
const adminStatsRoutes = require("./routes/adminStatsRoutes");
// index.js
const customerRoutes = require("./routes/customerRoutes");

const staffRoutes = require("./routes/staffRoutes");




const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminStatsRoutes);  // GET /api/admin/stats
app.use("/api/admin/categories", categoryRoutes);
app.use("/customers", customerRoutes);
app.use("/api/admin/books", bookRoutes);
app.use("/api/admin/staff", staffRoutes);
app.use("/api/admin/sales", salesRoutes);

// MongoDB Connection (fixed)
mongoose
  .connect("mongodb://127.0.0.1:27017/bookstall")  // no options
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Start Server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
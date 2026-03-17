const mongoose = require("mongoose");

// Create a unified Category schema
const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,   // ensures no duplicates
      trim: true
    },
  },
  { timestamps: true } // keeps createdAt and updatedAt
);

// Create model
const Category = mongoose.model("Category", categorySchema);

// Export model
module.exports = Category;
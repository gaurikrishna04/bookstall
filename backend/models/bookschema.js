const mongoose = require("mongoose");

// Unified Book Schema with Stock Management
const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },       // book title
    author: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    image: { type: String },                       // optional image field
    stock: { type: Number, default: 0 },           // current stock quantity
    createdBy: { type: String, enum: ["admin", "staff"], default: "admin" },
    updatedBy: { type: String, enum: ["admin", "staff"] },
    updatedAt: { type: Date },                     // last updated timestamp
  },
  { timestamps: true }                             // automatically adds createdAt and updatedAt
);

// Create model
const Book = mongoose.model("Book", bookSchema);

// Export model
module.exports = Book;
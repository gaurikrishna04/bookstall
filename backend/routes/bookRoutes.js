const express = require("express");
const router = express.Router();
const Book = require("../models/bookschema");

// ---------------- GET all books ----------------
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, books });
  } catch (err) {
    console.error("Get books error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch books" });
  }
});

// ---------------- ADD book (Admin) ----------------
router.post("/", async (req, res) => {
  try {
    const { title, author, price, category, stock } = req.body;

    if (!title || !author || !price || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, Author, Price and Category are required",
      });
    }

    const newBook = new Book({
      title,
      author,
      price,
      category,
      stock: stock || 0,   // initial stock
      createdBy: "admin",
      updatedBy: "admin",
    });

    await newBook.save();

    res.status(201).json({
      success: true,
      book: newBook,
      message: "Book added successfully",
    });
  } catch (err) {
    console.error("Add book error:", err);
    res.status(500).json({ success: false, message: "Failed to add book" });
  }
});

// ---------------- DELETE book ----------------
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.json({ success: true, message: "Book deleted successfully" });
  } catch (err) {
    console.error("Delete book error:", err);
    res.status(500).json({ success: false, message: "Failed to delete book" });
  }
});

// ---------------- UPDATE STOCK AFTER SALE (Staff) ----------------
router.put("/stock/:id", async (req, res) => {
  try {
    const { quantitySold } = req.body;  // number of books sold

    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    if (book.stock < quantitySold) {
      return res.status(400).json({ success: false, message: "Not enough stock" });
    }

    book.stock -= quantitySold;       // reduce stock
    book.updatedBy = "staff";         // mark updated by staff
    book.updatedAt = new Date();

    await book.save();

    res.json({ success: true, book, message: "Stock updated successfully" });
  } catch (err) {
    console.error("Update stock error:", err);
    res.status(500).json({ success: false, message: "Failed to update stock" });
  }
});

module.exports = router;
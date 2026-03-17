import { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  IconButton,
  MenuItem,
  Box,
  Chip,
  Stack
} from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import CategoryIcon from "@mui/icons-material/Category";
import PersonIcon from "@mui/icons-material/Person";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

import { motion } from "framer-motion";

function ManageBooks() {

  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    price: "",
    category: "",
  });

  useEffect(() => {
    fetchBooks();
    fetchCategories();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/admin/books");
      setBooks(res.data.books || []);
    } catch (err) {
      console.error("Failed to fetch books:", err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/admin/categories");
      setCategories(res.data.categories || []);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  };

  const addBook = async () => {
    if (!newBook.title || !newBook.author || !newBook.price || !newBook.category) return;

    try {
      await axios.post("http://localhost:5001/api/admin/books", {
        ...newBook,
        createdBy: localStorage.getItem("customerId")
      });

      setNewBook({ title: "", author: "", price: "", category: "" });
      fetchBooks();
    } catch (err) {
      console.error("Failed to add book:", err);
    }
  };

  const deleteBook = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/admin/books/${id}`);
      fetchBooks();
    } catch (err) {
      console.error("Failed to delete book:", err);
    }
  };

  return (

    <Box sx={{ position: "relative", minHeight: "100vh" }}>

      {/* Background Image */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage:
            "url(https://images.unsplash.com/photo-1524995997946-a1c2e315a42f)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(8px)",
          zIndex: -2
        }}
      />

      {/* Dark Overlay */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.35)",
          zIndex: -1
        }}
      />

      <Container sx={{ py: 5 }}>

        {/* Header */}
        <Stack direction="row" alignItems="center" spacing={1} mb={4}>
          <MenuBookIcon sx={{ fontSize: 35, color: "#fff" }} />
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              color: "#fff"
            }}
          >
            Manage Books
          </Typography>
        </Stack>

        {/* Add Book Form */}
        <Card sx={{ p: 3, mb: 4, borderRadius: 4, backdropFilter: "blur(10px)" }}>
          <Typography variant="h6" mb={2}>
            Add New Book
          </Typography>

          <Grid container spacing={2}>

            <Grid item xs={12} sm={3}>
              <TextField
                label="Title"
                value={newBook.title}
                onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                fullWidth
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <TextField
                label="Author"
                value={newBook.author}
                onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                fullWidth
              />
            </Grid>

            <Grid item xs={12} sm={2}>
              <TextField
                label="Price"
                type="number"
                value={newBook.price}
                onChange={(e) => setNewBook({ ...newBook, price: e.target.value })}
                fullWidth
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <TextField
                select
                label="Category"
                value={newBook.category}
                onChange={(e) => setNewBook({ ...newBook, category: e.target.value })}
                fullWidth
              >
                {categories.map((cat) => (
                  <MenuItem key={cat._id} value={cat.name}>
                    {cat.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={1}>
              <Button
                variant="contained"
                startIcon={<AddCircleIcon />}
                fullWidth
                sx={{ height: "100%" }}
                onClick={addBook}
              >
                Add
              </Button>
            </Grid>

          </Grid>
        </Card>

        {/* Books */}
        <Grid container spacing={3}>
          {books.map((book) => (
            <Grid item xs={12} sm={6} md={4} key={book._id}>

              <motion.div whileHover={{ scale: 1.05 }}>

                <Card sx={{ borderRadius: 4, overflow: "hidden" }}>

                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
                    alt="book"
                    sx={{
                      width: "100%",
                      height: 160,
                      objectFit: "cover"
                    }}
                  />

                  <CardContent>

                    <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                      <MenuBookIcon sx={{ color: "#8b4513" }} />
                      <Typography variant="h6">{book.title}</Typography>
                    </Stack>

                    <Typography variant="body2">
                      Author: {book.author}
                    </Typography>

                    <Typography variant="body2">
                      Price: ₹{book.price}
                    </Typography>

                    <Chip
                      icon={<CategoryIcon />}
                      label={book.category}
                      sx={{ mt: 1 }}
                    />

                    <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                      <IconButton
                        color="error"
                        onClick={() => deleteBook(book._id)}
                      >
                        <DeleteOutlineIcon />
                      </IconButton>
                    </Box>

                  </CardContent>

                </Card>

              </motion.div>

            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}

export default ManageBooks;
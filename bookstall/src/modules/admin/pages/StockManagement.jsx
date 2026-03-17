import axios from "axios";
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  TextField,
  Button,
  Stack
} from "@mui/material";

import InventoryIcon from "@mui/icons-material/Inventory";
import LibraryAddIcon from "@mui/icons-material/LibraryAdd";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";

import { motion } from "framer-motion";

function StockManagement() {

  const [books, setBooks] = useState([]);
  const [stockInput, setStockInput] = useState({});

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/admin/books");
      setBooks(res.data.books);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const handleStockChange = (id, value) => {
    setStockInput({ ...stockInput, [id]: value });
  };

  const addStock = async (id) => {
    try {

      const quantity = Number(stockInput[id]);

      await axios.put(`http://localhost:5001/books/${id}/stock`, {
        stockChange: quantity,
        updatedBy: "admin"
      });

      alert("Stock added successfully");

      fetchBooks();

    } catch (error) {
      console.error("Stock update error:", error);
    }
  };

  return (

    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        position: "relative"
      }}
    >

      {/* Floating Books */}

      <FloatingBook top="10%" left="5%" size={80} delay={0} />
      <FloatingBook top="35%" left="92%" size={60} delay={1} />
      <FloatingBook top="75%" left="8%" size={70} delay={2} />
      <FloatingBook top="80%" left="85%" size={90} delay={3} />

      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(4px)",
          p: 5
        }}
      >

        {/* Title */}

        <Stack
          direction="row"
          spacing={1}
          justifyContent="center"
          alignItems="center"
          mb={4}
        >

          <InventoryIcon sx={{ fontSize: 40, color: "#8b4513" }} />

          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              background: "linear-gradient(45deg,#8b4513,#ff7b54)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            Stock Management
          </Typography>

        </Stack>

        {/* Table */}

        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 4,
            boxShadow: "0 10px 40px rgba(0,0,0,0.15)"
          }}
        >

          <Table>

            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>

                <TableCell><b>Title</b></TableCell>
                <TableCell><b>Author</b></TableCell>
                <TableCell><b>Stock</b></TableCell>
                <TableCell><b>Add Quantity</b></TableCell>
                <TableCell><b>Action</b></TableCell>

              </TableRow>
            </TableHead>

            <TableBody>

              {books.map((book) => (

                <TableRow
                  key={book._id}
                  hover
                  sx={{
                    "&:hover": {
                      backgroundColor: "#fafafa"
                    }
                  }}
                >

                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        color: "#2e7d32"
                      }}
                    >
                      {book.stock}
                    </Typography>
                  </TableCell>

                  <TableCell>

                    <TextField
                      type="number"
                      size="small"
                      placeholder="Quantity"
                      sx={{ width: 120 }}
                      onChange={(e) =>
                        handleStockChange(book._id, e.target.value)
                      }
                    />

                  </TableCell>

                  <TableCell>

                    <Button
                      component={motion.button}
                      whileHover={{ scale: 1.08 }}
                      variant="contained"
                      color="success"
                      startIcon={<LibraryAddIcon />}
                      onClick={() => addStock(book._id)}
                    >
                      Add
                    </Button>

                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </TableContainer>

      </Box>

    </Box>

  );
}

function FloatingBook({ top, left, size, delay }) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [0, -20, 0] }}
      transition={{
        duration: 6,
        repeat: Infinity,
        delay: delay
      }}
      style={{
        position: "absolute",
        top: top,
        left: left,
        opacity: 0.15
      }}
    >
      <AutoStoriesIcon sx={{ fontSize: size, color: "#8b4513" }} />
    </motion.div>
  );
}

export default StockManagement;
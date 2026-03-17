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
  Box,
  Stack,
  Chip,
} from "@mui/material";

import CategoryIcon from "@mui/icons-material/Category";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddCircleIcon from "@mui/icons-material/AddCircle";

import { motion } from "framer-motion";

function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/admin/categories");
      setCategories(res.data.categories);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  };

  const addCategory = async () => {
    if (!newCategory.trim()) return;

    try {
      await axios.post("http://localhost:5001/api/admin/categories", {
        name: newCategory,
      });

      setNewCategory("");
      fetchCategories();
    } catch (err) {
      console.error("Failed to add category:", err);
    }
  };

  const deleteCategory = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/admin/categories/${id}`);
      fetchCategories();
    } catch (err) {
      console.error("Failed to delete category:", err);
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
            "url(https://images.unsplash.com/photo-1521587760476-6c12a4b040da)",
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
          <CategoryIcon sx={{ fontSize: 35, color: "#fff" }} />
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              color: "#fff"
            }}
          >
            Manage Categories
          </Typography>
        </Stack>

        {/* Add Category Card */}
        <Card
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 4,
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(255,255,255,0.8)"
          }}
        >
          <Typography variant="h6" mb={2}>
            Add New Category
          </Typography>

          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <TextField
              fullWidth
              label="Category Name"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />

            <Button
              variant="contained"
              startIcon={<AddCircleIcon />}
              sx={{ px: 4 }}
              onClick={addCategory}
            >
              Add
            </Button>
          </Box>
        </Card>

        {/* Categories Grid */}
        <Grid container spacing={3}>
          {categories.map((cat) => (
            <Grid item xs={12} sm={6} md={4} key={cat._id}>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 200 }}
              >

                <Card
                  sx={{
                    borderRadius: 4,
                    backdropFilter: "blur(10px)",
                    backgroundColor: "rgba(255,255,255,0.85)",
                    transition: "0.3s",
                    "&:hover": {
                      boxShadow: "0 15px 40px rgba(0,0,0,0.3)"
                    }
                  }}
                >

                  <CardContent>

                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CategoryIcon sx={{ color: "#8b4513" }} />

                      <Typography variant="h6">
                        {cat.name}
                      </Typography>
                    </Stack>

                    <Chip
                      label="Category"
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{ mt: 1 }}
                    />

                    <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                      <IconButton
                        color="error"
                        onClick={() => deleteCategory(cat._id)}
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

export default ManageCategories;
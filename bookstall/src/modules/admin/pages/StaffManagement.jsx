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
  Stack
} from "@mui/material";

import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import PersonIcon from "@mui/icons-material/Person";
import AddCircleIcon from "@mui/icons-material/AddCircle";

import { motion } from "framer-motion";

function StaffManagement() {

  const [staffs, setStaffs] = useState([]);

  const [newStaff, setNewStaff] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  useEffect(() => {
    fetchStaffs();
  }, []);

  const fetchStaffs = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/admin/staff");
      setStaffs(res.data.staffs || []);
    } catch (error) {
      console.error("Error fetching staff:", error);
    }
  };

  const addStaff = async () => {
    if (!newStaff.name || !newStaff.email || !newStaff.phone || !newStaff.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5001/api/admin/staff", newStaff);

      setNewStaff({
        name: "",
        email: "",
        phone: "",
        password: ""
      });

      fetchStaffs();
    } catch (error) {
      console.error("Error adding staff:", error);
    }
  };

  const deleteStaff = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/admin/staff/${id}`);
      fetchStaffs();
    } catch (error) {
      console.error("Error deleting staff:", error);
    }
  };

  return (

    <Box sx={{ position: "relative", minHeight: "100vh" }}>

      {/* Background */}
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
          <PersonIcon sx={{ fontSize: 35, color: "#fff" }} />
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              color: "#fff"
            }}
          >
            Staff Management
          </Typography>
        </Stack>

        {/* Add Staff Form */}

        <Card
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 4,
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(255,255,255,0.85)"
          }}
        >

          <Typography variant="h6" mb={2}>
            Add New Staff
          </Typography>

          <Grid container spacing={2}>

            <Grid item xs={12} sm={3}>
              <TextField
                label="Name"
                fullWidth
                value={newStaff.name}
                onChange={(e) =>
                  setNewStaff({ ...newStaff, name: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <TextField
                label="Email"
                fullWidth
                value={newStaff.email}
                onChange={(e) =>
                  setNewStaff({ ...newStaff, email: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={12} sm={2}>
              <TextField
                label="Phone"
                fullWidth
                value={newStaff.phone}
                onChange={(e) =>
                  setNewStaff({ ...newStaff, phone: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={12} sm={2}>
              <TextField
                label="Password"
                type="password"
                fullWidth
                value={newStaff.password}
                onChange={(e) =>
                  setNewStaff({ ...newStaff, password: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={12} sm={2}>
              <Button
                variant="contained"
                startIcon={<AddCircleIcon />}
                fullWidth
                onClick={addStaff}
              >
                Add Staff
              </Button>
            </Grid>

          </Grid>

        </Card>

        {/* Staff List */}

        <Grid container spacing={3}>

          {staffs.map((staff) => (
            <Grid item xs={12} sm={6} md={4} key={staff._id}>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 200 }}
              >

                <Card
                  sx={{
                    borderRadius: 4,
                    backdropFilter: "blur(10px)",
                    backgroundColor: "rgba(255,255,255,0.9)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    p: 2
                  }}
                >

                  <CardContent sx={{ display: "flex", alignItems: "center" }}>

                    <PersonIcon sx={{ mr: 2, color: "#1976d2" }} />

                    <Box>
                      <Typography variant="h6">{staff.name}</Typography>
                      <Typography variant="body2">{staff.email}</Typography>
                      <Typography variant="body2">{staff.phone}</Typography>
                    </Box>

                  </CardContent>

                  <IconButton
                    color="error"
                    onClick={() => deleteStaff(staff._id)}
                  >
                    <DeleteOutlineIcon />
                  </IconButton>

                </Card>

              </motion.div>

            </Grid>
          ))}

        </Grid>

      </Container>

    </Box>
  );
}

export default StaffManagement;
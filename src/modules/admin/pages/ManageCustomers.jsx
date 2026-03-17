import axios from "axios";
import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip,
  Stack
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

function ManageCustomers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:5001/customers");
      setCustomers(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleStatus = async (id, newStatus) => {
    try {
      const res = await axios.put(
        `http://localhost:5001/customers/${id}/status`,
        { status: newStatus }
      );
      setCustomers(customers.map(c => c._id === id ? res.data : c));
    } catch (err) {
      console.error("Status update error:", err);
      alert("Failed to update status.");
    }
  };

  return (

    <Box sx={{ position: "relative", minHeight: "100vh", p: 4 }}>

      {/* Background */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage:
            "url(https://images.unsplash.com/photo-1512820790803-83ca734da794)",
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

      {/* Header */}
      <Stack direction="row" alignItems="center" spacing={1} mb={3}>
        <PersonIcon sx={{ fontSize: 35, color: "#fff" }} />
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            color: "#fff"
          }}
        >
          Manage Customers
        </Typography>
      </Stack>

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255,255,255,0.85)",
          borderRadius: 4
        }}
      >

        <Table>

          <TableHead>
            <TableRow>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Email</b></TableCell>
              <TableCell><b>Phone</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell><b>Action</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>

            {customers.map((c) => (

              <TableRow
                key={c._id}
                hover
                sx={{
                  transition: "0.3s",
                  "&:hover": {
                    backgroundColor: "rgba(0,0,0,0.05)"
                  }
                }}
              >

                <TableCell>{c.name}</TableCell>

                <TableCell>{c.email}</TableCell>

                <TableCell>{c.phonenumber}</TableCell>

                <TableCell>

                  {c.status === "pending" && (
                    <Chip label="Pending" color="warning" size="small" />
                  )}

                  {c.status === "accepted" && (
                    <Chip
                      icon={<CheckCircleIcon />}
                      label="Accepted"
                      color="success"
                      size="small"
                    />
                  )}

                  {c.status === "rejected" && (
                    <Chip
                      icon={<CancelIcon />}
                      label="Rejected"
                      color="error"
                      size="small"
                    />
                  )}

                </TableCell>

                <TableCell>

                  {c.status === "pending" ? (
                    <>
                      <Button
                        variant="contained"
                        color="success"
                        sx={{ mr: 1 }}
                        startIcon={<CheckCircleIcon />}
                        onClick={() => handleStatus(c._id, "accepted")}
                      >
                        Accept
                      </Button>

                      <Button
                        variant="contained"
                        color="error"
                        startIcon={<CancelIcon />}
                        onClick={() => handleStatus(c._id, "rejected")}
                      >
                        Reject
                      </Button>
                    </>
                  ) : (
                    <Typography>
                      {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                    </Typography>
                  )}

                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </TableContainer>

    </Box>
  );
}

export default ManageCustomers;
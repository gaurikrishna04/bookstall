import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Box,
  Grid,
  Card,
  CardContent,
  Stack
} from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import BarChartIcon from "@mui/icons-material/BarChart";

import { motion } from "framer-motion";

function Sales() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/admin/sales");
        if (res.data.success) setSales(res.data.sales);
      } catch (err) {
        console.error("Failed to fetch sales", err);
      }
    };
    fetchSales();
  }, []);

  const totalBooksSold = sales.reduce((sum, sale) => sum + Number(sale.quantity), 0);
  const totalRevenue = sales.reduce((sum, sale) => sum + Number(sale.total), 0);

  return (
    <Box sx={{ position: "relative", minHeight: "100vh" }}>

      {/* Background */}
      <Box
        sx={{
          position: "fixed",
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

      {/* Overlay */}
      <Box
        sx={{
          position: "fixed",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.35)",
          zIndex: -1
        }}
      />

      <Container sx={{ py: 5 }}>

        {/* Page Title */}
        <Stack direction="row" spacing={1} alignItems="center" mb={4}>
          <BarChartIcon sx={{ fontSize: 35, color: "#fff" }} />
          <Typography variant="h4" sx={{ fontWeight: "bold", color: "#fff" }}>
            Sales Report
          </Typography>
        </Stack>

        {/* Summary Cards */}

        <Grid container spacing={3} mb={4}>

          <Grid item xs={12} md={6}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Card
                sx={{
                  borderRadius: 4,
                  backdropFilter: "blur(10px)",
                  backgroundColor: "rgba(255,255,255,0.9)"
                }}
              >
                <CardContent sx={{ display: "flex", alignItems: "center" }}>
                  <MenuBookIcon sx={{ fontSize: 40, mr: 2, color: "#1976d2" }} />
                  <Box>
                    <Typography variant="h6">Books Sold</Typography>
                    <Typography variant="h4">{totalBooksSold}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={6}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Card
                sx={{
                  borderRadius: 4,
                  backdropFilter: "blur(10px)",
                  backgroundColor: "rgba(255,255,255,0.9)"
                }}
              >
                <CardContent sx={{ display: "flex", alignItems: "center" }}>
                  <CurrencyRupeeIcon sx={{ fontSize: 40, mr: 2, color: "green" }} />
                  <Box>
                    <Typography variant="h6">Total Revenue</Typography>
                    <Typography variant="h4">₹{totalRevenue}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

        </Grid>

        {/* Sales Table */}

        <Paper
          sx={{
            borderRadius: 4,
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(255,255,255,0.9)",
            overflow: "hidden"
          }}
        >
          <Table>

            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff" }}>Book</TableCell>
                <TableCell sx={{ color: "#fff" }}>Customer</TableCell>
                <TableCell sx={{ color: "#fff" }}>Quantity</TableCell>
                <TableCell sx={{ color: "#fff" }}>Price</TableCell>
                <TableCell sx={{ color: "#fff" }}>Total</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {sales.map((sale) => (
                <TableRow
                  key={sale._id}
                  sx={{
                    "&:hover": {
                      backgroundColor: "#f5f5f5",
                      cursor: "pointer"
                    }
                  }}
                >
                  <TableCell>{sale.book}</TableCell>
                  <TableCell>{sale.customer}</TableCell>
                  <TableCell>{sale.quantity}</TableCell>
                  <TableCell>₹{sale.price}</TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "green" }}>
                    ₹{sale.total}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </Paper>

      </Container>

    </Box>
  );
}

export default Sales;
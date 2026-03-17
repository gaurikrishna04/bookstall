import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Stack
} from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import CategoryIcon from "@mui/icons-material/Category";
import PeopleIcon from "@mui/icons-material/People";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";

import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import CountUp from "react-countup";

function AdminDashboard() {
  const [booksCount, setBooksCount] = useState(0);
  const [categoriesCount, setCategoriesCount] = useState(0);
  const [customersCount, setCustomersCount] = useState(0);
  const [salesToday, setSalesToday] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/admin/stats");

        if (res.data.success) {
          setBooksCount(res.data.booksCount);
          setCategoriesCount(res.data.categoriesCount);
          setCustomersCount(res.data.customersCount);
          setSalesToday(res.data.salesToday);
        }
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      }
    };

    fetchStats();
  }, []);

  const cardAnim = {
    whileHover: { scale: 1.07, y: -8 },
    transition: { type: "spring", stiffness: 200 }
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

      {/* Floating Book Decorations */}

      <FloatingBook top="10%" left="5%" size={80} delay={0} />
      <FloatingBook top="30%" left="90%" size={60} delay={1} />
      <FloatingBook top="70%" left="8%" size={70} delay={2} />
      <FloatingBook top="80%" left="85%" size={90} delay={3} />
      <FloatingBook top="50%" left="50%" size={65} delay={4} />

      {/* Blur overlay */}
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "rgba(255,255,255,0.90)",
          backdropFilter: "blur(4px)",
          pb: 6
        }}
      >

        <Container sx={{ pt: 5 }}>

          {/* Header */}

          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            alignItems="center"
            mb={3}
          >
            <DashboardIcon sx={{ fontSize: 40, color: "#8b4513" }} />

            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                background: "linear-gradient(45deg,#8b4513,#ff7b54)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              Admin Dashboard
            </Typography>

          </Stack>

          <Typography
            variant="h6"
            align="center"
            sx={{ mb: 4, color: "#555" }}
          >
            Welcome Back Admin 👋
          </Typography>

          {/* Quick Buttons */}

          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            mb={5}
          >

            <Button
              variant="contained"
              startIcon={<AddCircleIcon />}
              sx={{ borderRadius: 6 }}
              onClick={() => navigate("/admin/books")}
            >
              Add Book
            </Button>

            <Button
              variant="outlined"
              startIcon={<CategoryIcon />}
              sx={{ borderRadius: 6 }}
              onClick={() => navigate("/admin/categories")}
            >
              Add Category
            </Button>

          </Stack>

          <Grid container spacing={4}>

            {/* Books */}

            <Grid item xs={12} sm={6} md={3}>
              <motion.div {...cardAnim}>
                <Card sx={{ ...cardStyle, background: "#fff3e6" }}>
                  <CardContent>

                    <IconCircle color="#ff9800">
                      <MenuBookIcon />
                    </IconCircle>

                    <Typography variant="h6">
                      Total Books
                    </Typography>

                    <Typography variant="h4" fontWeight="bold">
                      <CountUp end={booksCount} duration={2} />
                    </Typography>

                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            {/* Categories */}

            <Grid item xs={12} sm={6} md={3}>
              <motion.div {...cardAnim}>
                <Card sx={{ ...cardStyle, background: "#e3f2fd" }}>
                  <CardContent>

                    <IconCircle color="#2196f3">
                      <CategoryIcon />
                    </IconCircle>

                    <Typography variant="h6">
                      Categories
                    </Typography>

                    <Typography variant="h4" fontWeight="bold">
                      <CountUp end={categoriesCount} duration={2} />
                    </Typography>

                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            {/* Customers */}

            <Grid item xs={12} sm={6} md={3}>
              <motion.div {...cardAnim}>
                <Card sx={{ ...cardStyle, background: "#e8f5e9" }}>
                  <CardContent>

                    <IconCircle color="#4caf50">
                      <PeopleIcon />
                    </IconCircle>

                    <Typography variant="h6">
                      Customers
                    </Typography>

                    <Typography variant="h4" fontWeight="bold">
                      <CountUp end={customersCount} duration={2} />
                    </Typography>

                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            {/* Sales */}

            <Grid item xs={12} sm={6} md={3}>
              <motion.div {...cardAnim}>
                <Card sx={{ ...cardStyle, background: "#fff8e1" }}>
                  <CardContent>

                    <IconCircle color="#ff5722">
                      <CurrencyRupeeIcon />
                    </IconCircle>

                    <Typography variant="h6">
                      Sales Today
                    </Typography>

                    <Typography variant="h4" fontWeight="bold">
                      ₹<CountUp end={salesToday} duration={2} />
                    </Typography>

                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            {/* Staff */}

            <Grid item xs={12} sm={6} md={3}>
              <motion.div {...cardAnim}>
                <Card
                  sx={{ ...cardStyle, background: "#f3e5f5" }}
                  onClick={() => navigate("/admin/staff")}
                >

                  <CardContent>

                    <IconCircle color="#9c27b0">
                      <PeopleAltIcon />
                    </IconCircle>

                    <Typography variant="h6">
                      Manage Staff
                    </Typography>

                    <Typography variant="body2">
                      Add / Remove Staff
                    </Typography>

                  </CardContent>

                </Card>
              </motion.div>
            </Grid>

          </Grid>
        </Container>
      </Box>
    </Box>
  );
}

const cardStyle = {
  borderRadius: 5,
  boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
  transition: "0.3s",
  cursor: "pointer",
  textAlign: "center",
  "&:hover": {
    boxShadow: "0 15px 45px rgba(0,0,0,0.25)"
  }
};

function IconCircle({ children, color }) {
  return (
    <Box
      sx={{
        width: 60,
        height: 60,
        borderRadius: "50%",
        background: color,
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 10px auto",
        fontSize: 30
      }}
    >
      {children}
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

export default AdminDashboard;
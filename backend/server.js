const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const morgan = require("morgan");
const evidenceRoutes = require("./routes/evidenceRoutes");

// Load Environment Variables
dotenv.config();

// Initialize Firebase Admin
require("./config/firebaseAdmin");

// Database Connection
const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");

// Connect MongoDB
connectDB();

const app = express();

// ===================================
// Middleware
// ===================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(morgan("dev"));

// ===================================
// API Routes
app.use("/api/evidence", evidenceRoutes);
// ===================================

// Authentication Routes
app.use("/api/auth", authRoutes);

// Complaint Routes
app.use("/api/complaints", complaintRoutes);

// ===================================
// Root Route
// ===================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    project: "CampusResolve AI",
    message: "Backend Running Successfully 🚀",
    version: "1.0.0",
  });
});

// ===================================
// Health Check Route
// ===================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "Healthy",
    timestamp: new Date(),
  });
});

// ===================================
// 404 Route
// ===================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// ===================================
// Start Server
// ===================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("=================================");
  console.log(`🚀 Server Running on Port ${PORT}`);
  console.log(`🌍 http://localhost:${PORT}`);
  console.log("=================================");
});
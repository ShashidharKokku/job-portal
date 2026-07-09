// server.js
// Entry point of our backend Express application.
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Import our route files
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

// ----- Middleware -----
app.use(cors()); // allows the React frontend (different port) to call this API
app.use(express.json()); // lets us read JSON data sent in request bodies

// ----- Connect to MongoDB -----
connectDB();

// ----- Routes -----
// Every route inside authRoutes.js will be prefixed with /api/auth
app.use("/api/auth", authRoutes);
// Every route inside jobRoutes.js will be prefixed with /api/jobs
app.use("/api/jobs", jobRoutes);
// Every route inside applicationRoutes.js will be prefixed with /api/applications
app.use("/api/applications", applicationRoutes);

// Simple health check route
app.get("/", (req, res) => {
  res.send("Job Portal API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

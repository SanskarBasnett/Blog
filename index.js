require('dotenv').config(); // Load .env

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 9000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/blogapp";

// Check if MONGODB_URI is configured
if (!process.env.MONGODB_URI) {
  console.warn("⚠️  Warning: MONGODB_URI not found in .env file. Using default: mongodb://localhost:27017/blogapp");
  console.warn("💡 Tip: Create a .env file in the root directory with your MongoDB connection string.");
}

// Middleware
app.use(express.json());
app.use(express.static("public")); // Serve static files from public directory

// Routes
const authRoutes = require("./src/routers/authroute");
app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// Connect to MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log(" MongoDB connected successfully");

  // Start server only after DB connection
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.error("MongoDB connection error:", err);
});

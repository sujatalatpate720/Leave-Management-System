const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./configuration/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Manager Leave Routes
app.use(
  "/api/leave-requests",
  require("./routes/leaveRequestRoutes")
);

// Server Port
const PORT = process.env.PORT || 5000;

// Connect Database and Start Server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
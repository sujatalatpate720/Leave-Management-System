const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./configuration/db");

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Authentication Routes
app.use("/api/auth", require("./routes/authRoutes"));

// Manager Leave Routes
app.use("/api/leave-requests", require("./routes/leaveRequestRoutes"));

// Home Route
app.get("/", (req, res) => {
    res.json({
        message: "Leave Management Backend is running"
    });
});

// Server Port
const PORT = process.env.PORT || 5000;

// Connect Database and Start Server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
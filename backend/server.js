import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

//Data Connection Path
import connectDB from './config/db.js';

//Import Routes
import Routes from "./routes/routes.js"

// Load environment variables from .env
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Make uploads folder publicly accessible
app.use("/uploads", express.static("uploads"));

// Connect DB
connectDB();

// Use a fallback port in case .env is missing PORT
const PORT = process.env.PORT || 5000;

// Custom Routes
app.use("/api", Routes);

// Root Route
app.get('/', (req, res) => {
    res.status(200).send("Welcome to root URL of Server");
});

// Start server
app.listen(PORT, (error) => {
    if (!error) {
        console.log(`✅ Server is running at http://localhost:${PORT}`);
    } else {
        console.error("❌ Error occurred, server can't start", error);
    }
});
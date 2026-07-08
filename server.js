import express from "express";
import mongoose from "mongoose";
import bookingRoutes from "./routes/booking.js";

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/bookings", bookingRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/booking-system")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Test Route
app.get("/", (req, res) => {
res.send("Booking API is running 🚀");
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
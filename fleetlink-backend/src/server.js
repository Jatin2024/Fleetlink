const express = require("express");
const connectDB = require("./db");
const vehicleRoutes = require("./routes/vehicleRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
require("dotenv").config();

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("Using Mongo URI:", process.env.MONGO_URI);
console.log("Using Test URI:", process.env.MONGO_URI_TEST);

const app = express();
app.use(express.json());

// Mount routes
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/bookings", bookingRoutes);

// Only start server if not in test mode
if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 5000;
  connectDB()
    .then(() => {
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => console.error("DB connection failed:", err));
}

module.exports = app;

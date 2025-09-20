const Vehicle = require("../models/Vehicle");
const Booking = require("../models/Booking");
const { calculateRideDurationHours } = require("../utils/rideDuration");

// Add Vehicle
exports.addVehicle = async (req, res) => {
  try {
    const { name, capacityKg, tyres } = req.body;

    // Presence validation
    if (!name || capacityKg === undefined || tyres === undefined) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Type validation
    if (typeof name !== "string") {
      return res.status(400).json({ message: "Name must be a string" });
    }
    if (typeof capacityKg !== "number" || capacityKg <= 0) {
      return res
        .status(400)
        .json({ message: "Capacity must be a positive number" });
    }
    if (typeof tyres !== "number" || tyres <= 0) {
      return res
        .status(400)
        .json({ message: "Tyres must be a positive number" });
    }

    // Create vehicle
    const vehicle = await Vehicle.create({ name, capacityKg, tyres });
    res.status(201).json(vehicle);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error adding vehicle", error: err.message });
  }
};

// Get Available Vehicles
exports.getAvailableVehicles = async (req, res) => {
  try {
    const { capacityRequired, fromPincode, toPincode, startTime } = req.query;

    // Check required params
    if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
      return res.status(400).json({ message: "Missing query parameters" });
    }

    // Type checks
    if (isNaN(Number(capacityRequired)) || Number(capacityRequired) <= 0) {
      return res
        .status(400)
        .json({ message: "capacityRequired must be a positive number" });
    }

    if (!/^\d{6}$/.test(fromPincode) || !/^\d{6}$/.test(toPincode)) {
      return res.status(400).json({
        message: "fromPincode and toPincode must be valid 6-digit numbers",
      });
    }

    const start = new Date(startTime);
    if (isNaN(start.getTime())) {
      return res.status(400).json({ message: "Invalid startTime format" });
    }

    if (start < new Date()) {
      return res
        .status(400)
        .json({ message: "startTime must be in the future" });
    }

    // Calculate ride duration
    const duration = calculateRideDurationHours(fromPincode, toPincode);
    if (typeof duration !== "number" || duration <= 0) {
      return res.status(400).json({ message: "Invalid ride duration" });
    }

    const end = new Date(start.getTime() + duration * 60 * 60 * 1000);

    // Find vehicles matching capacity
    let vehicles = await Vehicle.find({
      capacityKg: { $gte: Number(capacityRequired) },
    });

    // Filter by availability
    const availableVehicles = [];
    for (const v of vehicles) {
      const conflicts = await Booking.findOne({
        vehicleId: v._id,
        $or: [
          { startTime: { $lt: end }, endTime: { $gt: start } }, // overlap
        ],
      });

      if (!conflicts) {
        availableVehicles.push({
          ...v.toObject(),
          estimatedRideDurationHours: duration,
        });
      }
    }

    res.status(200).json(availableVehicles);
  } catch (err) {
    res.status(500).json({
      message: "Error checking availability",
      error: err.message,
    });
  }
};

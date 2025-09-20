const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server"); // your Express app
const Vehicle = require("../models/Vehicle");
const Booking = require("../models/Booking");

describe("GET /api/vehicles/available", () => {
  let vehicle1, vehicle2;

  beforeAll(async () => {
    // Connect to test DB
    await mongoose.connect(process.env.MONGO_URI_TEST);

    // Clean DB
    await Vehicle.deleteMany({});
    await Booking.deleteMany({});

    // Create test vehicles
    vehicle1 = await Vehicle.create({
      name: "Truck A",
      capacityKg: 5000,
      tyres: 6,
    });
    vehicle2 = await Vehicle.create({
      name: "Truck B",
      capacityKg: 1000,
      tyres: 4,
    });

    // Create a conflicting booking for vehicle1
    const now = new Date();
    const start = new Date(now.getTime() + 2 * 60 * 60 * 1000); // 2 hrs later
    const end = new Date(start.getTime() + 5 * 60 * 60 * 1000); // +5 hrs
    await Booking.create({
      vehicleId: vehicle1._id,
      fromPincode: "110001",
      toPincode: "110020",
      startTime: start,
      endTime: end,
      customerId: "cust001",
    });
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  it("should return 400 if required query params are missing", async () => {
    const res = await request(app).get("/api/vehicles/available");
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/Missing query parameters/);
  });

  it("should return 400 if capacityRequired is invalid", async () => {
    const res = await request(app)
      .get("/api/vehicles/available")
      .query({
        capacityRequired: -10,
        fromPincode: "110001",
        toPincode: "110020",
        startTime: new Date().toISOString(),
      });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(
      /capacityRequired must be a positive number/
    );
  });

  it("should return 400 if pincodes are invalid", async () => {
    const res = await request(app)
      .get("/api/vehicles/available")
      .query({
        capacityRequired: 1000,
        fromPincode: "123",
        toPincode: "456",
        startTime: new Date().toISOString(),
      });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/must be valid 6-digit numbers/);
  });

  it("should return 400 if startTime is in the past", async () => {
    const past = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const res = await request(app)
      .get("/api/vehicles/available")
      .query({
        capacityRequired: 1000,
        fromPincode: "110001",
        toPincode: "110020",
        startTime: past,
      });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/startTime must be in the future/);
  });

  it("should return only available vehicles", async () => {
    const future = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(); // 24 hrs later
    const res = await request(app)
      .get("/api/vehicles/available")
      .query({
        capacityRequired: 1000,
        fromPincode: "110001",
        toPincode: "110020",
        startTime: future,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    const vehicleIds = res.body.map((v) => v._id.toString());
    expect(vehicleIds).toContain(vehicle1._id.toString());
    expect(vehicleIds).toContain(vehicle2._id.toString());
  });

  it("should exclude vehicles with conflicting bookings", async () => {
    // Start time overlapping vehicle1 booking
    const conflictStart = new Date(
      Date.now() + 3 * 60 * 60 * 1000
    ).toISOString();
    const res = await request(app)
      .get("/api/vehicles/available")
      .query({
        capacityRequired: 1000,
        fromPincode: "110001",
        toPincode: "110020",
        startTime: conflictStart,
      });

    expect(res.statusCode).toBe(200);
    const vehicleIds = res.body.map((v) => v._id.toString());
    expect(vehicleIds).not.toContain(vehicle1._id.toString()); // vehicle1 is booked
    expect(vehicleIds).toContain(vehicle2._id.toString()); // vehicle2 is free
  });
});

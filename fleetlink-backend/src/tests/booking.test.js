const request = require("supertest");
const app = require("../server");
const Vehicle = require("../models/Vehicle");
const Booking = require("../models/Booking");
const { connect, clearDatabase, closeDatabase } = require("./setup");

beforeAll(async () => await connect());
afterEach(async () => await clearDatabase());
afterAll(async () => await closeDatabase());

describe("Booking API", () => {
  it("should create a booking for available vehicle", async () => {
    const vehicle = await Vehicle.create({
      name: "Truck A",
      capacityKg: 1000,
      tyres: 6,
    });

    const startTime = new Date(Date.now() + 60 * 60 * 1000); // 1 hour in future
    const res = await request(app).post("/api/bookings").send({
      vehicleId: vehicle._id,
      fromPincode: "123456",
      toPincode: "654321",
      startTime: startTime.toISOString(),
      customerId: "cust123",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.vehicleId).toBe(vehicle._id.toString());
    expect(res.body).toHaveProperty("endTime");
  });

  it("should not allow overlapping bookings for the same vehicle", async () => {
    const vehicle = await Vehicle.create({
      name: "Truck B",
      capacityKg: 1000,
      tyres: 6,
    });

    const startTime = new Date(Date.now() + 60 * 60 * 1000);

    // First booking
    await request(app).post("/api/bookings").send({
      vehicleId: vehicle._id,
      fromPincode: "123456",
      toPincode: "654321",
      startTime: startTime.toISOString(),
      customerId: "cust1",
    });

    // Second overlapping booking
    const res = await request(app).post("/api/bookings").send({
      vehicleId: vehicle._id,
      fromPincode: "123456",
      toPincode: "654322",
      startTime: startTime.toISOString(),
      customerId: "cust2",
    });

    expect(res.statusCode).toBe(409);
    expect(res.body.message).toMatch(/already booked/i);
  });

  it("should allow booking for the same vehicle at a non-overlapping time", async () => {
    const vehicle = await Vehicle.create({
      name: "Truck C",
      capacityKg: 1000,
      tyres: 6,
    });

    const firstStartTime = new Date(Date.now() + 60 * 60 * 1000);

    // First booking
    const firstBookingRes = await request(app).post("/api/bookings").send({
      vehicleId: vehicle._id,
      fromPincode: "123456",
      toPincode: "654321",
      startTime: firstStartTime.toISOString(),
      customerId: "cust1",
    });

    const firstBookingEndTime = new Date(firstBookingRes.body.endTime);

    // Second booking (non-overlapping)
    const secondStartTime = new Date(
      firstBookingEndTime.getTime() + 60 * 60 * 1000
    ); // 1 hour after first ends
    const secondRes = await request(app).post("/api/bookings").send({
      vehicleId: vehicle._id,
      fromPincode: "123456",
      toPincode: "654322",
      startTime: secondStartTime.toISOString(),
      customerId: "cust2",
    });

    expect(secondRes.statusCode).toBe(201);
    expect(secondRes.body.vehicleId).toBe(vehicle._id.toString());
  });

  it("should return 404 if vehicle does not exist", async () => {
    const startTime = new Date(Date.now() + 60 * 60 * 1000);
    const res = await request(app).post("/api/bookings").send({
      vehicleId: "64f1234567890abcdef12345",
      fromPincode: "123456",
      toPincode: "654321",
      startTime: startTime.toISOString(),
      customerId: "cust999",
    });

    expect(res.statusCode).toBe(404);
    expect(res.body.message).toMatch(/vehicle not found/i);
  });
});

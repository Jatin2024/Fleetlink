const request = require("supertest");
const app = require("../server");
const Vehicle = require("../models/Vehicle");
const { connect, clearDatabase, closeDatabase } = require("./setup");

beforeAll(async () => await connect());
afterEach(async () => await clearDatabase());
afterAll(async () => await closeDatabase());

describe("Vehicle API", () => {
  it("should create a new vehicle with valid data", async () => {
    const res = await request(app).post("/api/vehicles").send({
      name: "Truck A",
      capacityKg: 1000,
      tyres: 6,
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("_id");
    expect(res.body.name).toBe("Truck A");
  });

  it("should return 400 if required fields are missing", async () => {
    const res = await request(app).post("/api/vehicles").send({
      name: "Truck B",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/all fields are required/i);
  });
});

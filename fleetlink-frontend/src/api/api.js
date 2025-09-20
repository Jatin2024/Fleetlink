import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Vehicles
export const getAvailableVehicles = (
  fromPincode,
  toPincode,
  startTime,
  capacityRequired = 20
) =>
  API.get(`/vehicles/available`, {
    params: { fromPincode, toPincode, startTime, capacityRequired },
  });

export const createVehicle = (data) => API.post("/vehicles", data);

// Bookings
export const createBooking = (data) => API.post("/bookings", data);

export default API;

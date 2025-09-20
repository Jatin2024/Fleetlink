import React, { useState } from "react";
import { getAvailableVehicles, createBooking } from "../api/api";
import VehicleCard from "../components/VehicleCard";
import Message from "../components/Message";

const SearchAndBook = () => {
  const [form, setForm] = useState({
    capacityRequired: "",
    fromPincode: "",
    toPincode: "",
    startTime: "",
  });
  const [vehicles, setVehicles] = useState([]);
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage("");
    setVehicles([]);
    try {
      const data = await getAvailableVehicles(
        form.fromPincode,
        form.toPincode,
        form.startTime,
        Number(form.capacityRequired)
      );
      if (data.data.length === 0) {
        setMessage("No vehicles available for the selected criteria.");
      }
      setVehicles(data.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error fetching vehicles");
    }
  };

  const handleBook = async (vehicleId) => {
    setMessage("");
    try {
      const bookingData = {
        vehicleId,
        fromPincode: form.fromPincode,
        toPincode: form.toPincode,
        startTime: form.startTime,
        customerId: "cust123",
      };
      await createBooking(bookingData);
      setMessage("Booking created successfully!");

      setVehicles((prev) => prev.filter((v) => v._id !== vehicleId));
    } catch (err) {
      setMessage(err.response?.data?.message || "Error creating booking");
    }
  };

  return (
    <div className="mb-4">
      <h2>Search & Book Vehicle</h2>
      <form className="row g-3 mb-3" onSubmit={handleSearch}>
        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Capacity Required (kg)"
            name="capacityRequired"
            value={form.capacityRequired}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="From Pincode"
            name="fromPincode"
            value={form.fromPincode}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="To Pincode"
            name="toPincode"
            value={form.toPincode}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="datetime-local"
            className="form-control"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">
            Search Availability
          </button>
        </div>
      </form>

      {message && (
        <Message
          text={message}
          type={message.includes("Error") ? "error" : "success"}
        />
      )}

      <div className="row">
        {vehicles.map((v) => (
          <div className="col-md-4" key={v._id}>
            <VehicleCard vehicle={v} />
            <button
              className="btn btn-success mb-3"
              onClick={() => handleBook(v._id)}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchAndBook;

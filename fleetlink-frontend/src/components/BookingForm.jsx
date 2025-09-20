import React, { useState } from "react";

const BookingForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    vehicleId: "",
    fromPincode: "",
    toPincode: "",
    startTime: "",
    customerId: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({
      vehicleId: "",
      fromPincode: "",
      toPincode: "",
      startTime: "",
      customerId: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border rounded shadow-sm bg-light"
    >
      <div className="mb-3">
        <label className="form-label">Vehicle ID</label>
        <input
          name="vehicleId"
          placeholder="Vehicle ID"
          value={form.vehicleId}
          onChange={handleChange}
          required
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">From Pincode</label>
        <input
          name="fromPincode"
          placeholder="From Pincode"
          value={form.fromPincode}
          onChange={handleChange}
          required
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">To Pincode</label>
        <input
          name="toPincode"
          placeholder="To Pincode"
          value={form.toPincode}
          onChange={handleChange}
          required
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Start Time</label>
        <input
          name="startTime"
          type="datetime-local"
          value={form.startTime}
          onChange={handleChange}
          required
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Customer ID</label>
        <input
          name="customerId"
          placeholder="Customer ID"
          value={form.customerId}
          onChange={handleChange}
          required
          className="form-control"
        />
      </div>

      <button type="submit" className="btn btn-primary w-100">
        Book Vehicle
      </button>
    </form>
  );
};

export default BookingForm;

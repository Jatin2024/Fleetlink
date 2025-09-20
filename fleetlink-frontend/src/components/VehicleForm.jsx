import React, { useState } from "react";

const VehicleForm = ({ onSubmit }) => {
  const [form, setForm] = useState({ name: "", capacityKg: "", tyres: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      capacityKg: Number(form.capacityKg),
      tyres: Number(form.tyres),
    });
    setForm({ name: "", capacityKg: "", tyres: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded shadow-sm">
      <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Vehicle Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className="form-control"
          placeholder="Enter vehicle name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="capacityKg" className="form-label">
          Capacity (kg)
        </label>
        <input
          id="capacityKg"
          name="capacityKg"
          type="number"
          className="form-control"
          placeholder="Enter capacity in kg"
          value={form.capacityKg}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="tyres" className="form-label">
          Tyres
        </label>
        <input
          id="tyres"
          name="tyres"
          type="number"
          className="form-control"
          placeholder="Enter number of tyres"
          value={form.tyres}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Add Vehicle
      </button>
    </form>
  );
};

export default VehicleForm;

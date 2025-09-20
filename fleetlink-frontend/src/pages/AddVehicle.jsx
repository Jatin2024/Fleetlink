import React, { useState } from "react";
import VehicleForm from "../components/VehicleForm";
import { createVehicle } from "../api/api";
import Message from "../components/Message";

const AddVehicle = () => {
  const [message, setMessage] = useState("");

  const handleCreate = async (data) => {
    try {
      await createVehicle(data);
      setMessage("Vehicle added successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding vehicle");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Add Vehicle</h2>
      <div className="row">
        <div className="col-md-6">
          <VehicleForm onSubmit={handleCreate} />
        </div>
      </div>
      {message && (
        <div className="mt-3">
          <Message
            text={message}
            type={message.includes("Error") ? "error" : "success"}
          />
        </div>
      )}
    </div>
  );
};

export default AddVehicle;

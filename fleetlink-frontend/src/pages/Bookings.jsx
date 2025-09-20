import React, { useState } from "react";
import BookingForm from "../components/BookingForm";
import { createBooking } from "../api/api";
import Message from "../components/Message";

const Bookings = () => {
  const [message, setMessage] = useState("");

  const handleBooking = async (data) => {
    try {
      await createBooking(data);
      setMessage("Booking created successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error creating booking");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Book a Vehicle</h2>
      <div className="card p-4 shadow-sm">
        <BookingForm onSubmit={handleBooking} />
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

export default Bookings;

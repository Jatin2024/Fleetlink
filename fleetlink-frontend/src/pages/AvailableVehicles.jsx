import React, { useEffect, useState } from "react";
import { getAvailableVehicles } from "../api/api";
import VehicleCard from "../components/VehicleCard";

const AvailableVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const startTime = new Date();
  startTime.setHours(startTime.getHours() + 1); // add 1 hour
  const startTimeISO = startTime.toISOString();

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const data = await getAvailableVehicles(
          "110001",
          "110024",
          startTimeISO
        );
        setVehicles(data.data); // Axios returns {data: ...}
      } catch (err) {
        console.error("Error fetching vehicles:", err);
      }
    };
    fetchVehicles();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Available Vehicles</h2>
      <div className="row">
        {vehicles.length ? (
          vehicles.map((v) => (
            <div className="col-md-4" key={v._id}>
              <VehicleCard vehicle={v} />
            </div>
          ))
        ) : (
          <p>No vehicles available</p>
        )}
      </div>
    </div>
  );
};

export default AvailableVehicles;

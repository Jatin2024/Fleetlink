import React from "react";

const VehicleCard = ({ vehicle }) => {
  return (
    <div className="card mb-3 shadow-sm" style={{ minWidth: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{vehicle.name}</h5>
        <ul className="list-group list-group-flush mb-2">
          <li className="list-group-item">
            <strong>Capacity:</strong> {vehicle.capacityKg} kg
          </li>
          <li className="list-group-item">
            <strong>Tyres:</strong> {vehicle.tyres}
          </li>
          {vehicle.estimatedRideDurationHours && (
            <li className="list-group-item">
              <strong>Estimated Ride Duration:</strong>{" "}
              {vehicle.estimatedRideDurationHours} hrs
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default VehicleCard;

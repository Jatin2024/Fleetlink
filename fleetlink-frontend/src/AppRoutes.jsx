import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddVehicle from "./pages/AddVehicle";
import SearchAndBook from "./pages/SearchAndBook";

const AppRoutes = () => (
  <Router>
    <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
      <div className="container">
        <Link className="navbar-brand" to="/add-vehicle">
          FleetLink
        </Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/add-vehicle">
                Add Vehicle
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/search-book">
                Search & Book
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div className="container">
      <Routes>
        <Route path="/add-vehicle" element={<AddVehicle />} />
        <Route path="/search-book" element={<SearchAndBook />} />
        <Route path="*" element={<AddVehicle />} />
      </Routes>
    </div>
  </Router>
);

export default AppRoutes;

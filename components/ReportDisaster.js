import React, { useState, useContext, useEffect } from "react";
import { LocationContext } from "/Users/mihirdhamne/Documents/Projects/disaster-response-system/src/components/LocationContext.js";

function ReportDisaster() {

  const { location } = useContext(LocationContext);

  const [form, setForm] = useState({
    type: "",
    customType: "",
    location: "",
    address: "",
    description: ""
  });

  const disasterTypes = [
    "Flood",
    "Earthquake",
    "Fire",
    "Landslide",
    "Cyclone",
    "Building Collapse",
    "Road Accident",
    "Gas Leak",
    "Forest Fire",
    "Other"
  ];

  // Insert coordinates
  useEffect(() => {
    if (location) {
      setForm(prev => ({
        ...prev,
        location: `${location.lat}, ${location.lng}`
      }));

      fetchAddress(location.lat, location.lng);
    }
  }, [location]);

  // Reverse Geocoding (coords → address)
  const fetchAddress = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();

      setForm(prev => ({
        ...prev,
        address: data.display_name || "Address not found"
      }));
    } catch {
      setForm(prev => ({
        ...prev,
        address: "Unable to fetch address"
      }));
    }
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const finalType =
      form.type === "Other" ? form.customType : form.type;

    const finalForm = {
      ...form,
      type: finalType
    };

    console.log(finalForm);
    alert("Disaster Report Submitted!");
  };

  return (
    <div className="card p-4 shadow">
      <h3>Report a Disaster</h3>

      <form onSubmit={handleSubmit}>

        {/* DISASTER DROPDOWN */}
        <select
          className="form-control mb-3"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="">Select Disaster Type</option>
          {disasterTypes.map((d, i) => (
            <option key={i} value={d}>{d}</option>
          ))}
        </select>

        {/* OTHER TYPE */}
        {form.type === "Other" && (
          <input
            className="form-control mb-3"
            placeholder="Enter disaster type"
            onChange={(e) => setForm({ ...form, customType: e.target.value })}
          />
        )}

        {/* COORDINATES */}
        <input
          className="form-control mb-3"
          value={form.location}
          readOnly
          placeholder="Fetching GPS location..."
        />

        {/* ROUGH ADDRESS */}
        <input
          className="form-control mb-3"
          value={form.address}
          readOnly
          placeholder="Detecting address from GPS..."
        />

        {/* DESCRIPTION */}
        <textarea
          className="form-control mb-3"
          placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <button className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
}

export default ReportDisaster;
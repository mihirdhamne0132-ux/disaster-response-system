import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/hero-bg.jpg";

function HeroSection() {
  return (
    <div
      className="hero-section d-flex align-items-center text-white"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="overlay"></div>

      <div className="container text-center position-relative">
        <h1 className="display-4 fw-bold mb-3">
          National Disaster Emergency Platform
        </h1>

        <p className="lead mb-4">
          Real-time disaster reporting, AI severity prediction,
          volunteer coordination & emergency alerts.
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/report" className="btn btn-danger btn-lg px-4">
            <i className="bi bi-flag-fill me-2"></i>
            Report Emergency
          </Link>

          <Link to="/alerts" className="btn btn-outline-light btn-lg px-4">
            <i className="bi bi-bell-fill me-2"></i>
            View Alerts
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;

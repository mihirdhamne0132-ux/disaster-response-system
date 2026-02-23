import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

function Navbar() {

  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation(); // update on page change

  // Update navbar whenever route changes (login/logout reflected instantly)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);

    toast.success("Logout successful!");

    setTimeout(() => {
      navigate("/login");
    }, 1200);
  };


  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm sticky-top">
      <div className="container-fluid px-3 px-lg-4">

        {/* Brand */}
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <i className="bi bi-shield-fill-exclamation fs-4 me-2"></i>
          <span className="d-none d-sm-inline">Disaster Response</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          {/* LEFT MENU */}
          <ul className="navbar-nav me-auto text-center text-lg-start">
            <li className="nav-item"><NavLink className="nav-link px-3 py-2" to="/">Dashboard</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link px-3 py-2" to="/report">Report</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link px-3 py-2" to="/volunteers">Volunteers</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link px-3 py-2" to="/resources">Resources</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link px-3 py-2" to="/ai-severity">AI Prediction</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link px-3 py-2" to="/alerts">Alerts</NavLink></li>
          </ul>

          {/* RIGHT SIDE AUTH */}
          <div className="d-flex gap-2 justify-content-center mt-3 mt-lg-0">

            {!user ? (
              <>
                <Link to="/login" className="btn btn-light btn-sm fw-semibold">
                  <i className="bi bi-box-arrow-in-right me-2"></i> Login
                </Link>

                <Link to="/register" className="btn btn-dark btn-sm fw-semibold">
                  <i className="bi bi-person-plus-fill me-2"></i> Register
                </Link>
              </>
            ) : (
              <>
                <span className="text-white fw-semibold d-flex align-items-center me-2">
                  <i className="bi bi-person-circle me-2"></i>
                  Hello, {user.name}
                </span>

                <button onClick={handleLogout} className="btn btn-warning btn-sm fw-semibold">
                  <i className="bi bi-box-arrow-right me-2"></i> Logout
                </button>
              </>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;

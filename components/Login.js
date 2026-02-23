import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import "/Users/mihirdhamne/Documents/Projects/disaster-response-system/src/auth.css";

function Login() {

  const navigate = useNavigate();

  const [method, setMethod] = useState("email");

  const [form, setForm] = useState({
    email: "",
    phone: "",
    countryCode: "+91",
    password: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ---------------- LOGIN ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    let body = {};

    if (method === "email") {

      // If user typed number in email box
      if (/^\d+$/.test(form.email)) {
        toast.error("Invalid credentials");
        return;
      }

      body = {
        email: form.email,
        password: form.password
      };

    } else {

      // If user typed email in mobile box
      if (form.phone.includes("@")) {
        toast.error("Invalid credentials");
        return;
      }

      body = {
        contact: form.countryCode + form.phone,
        password: form.password
      };
    }

    try {
      const res = await fetch("http://localhost:5050/login", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(body)
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Invalid credentials");
        return;
      }

      // Save login session
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success(`Welcome ${data.user.name}`);
      navigate("/");

    } catch (err) {
      toast.error("Server not responding");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        <h3 className="auth-title">Login</h3>

        <form onSubmit={handleSubmit}>

          {/* LOGIN METHOD */}
          <select
            className="form-control mb-3"
            onChange={(e)=>setMethod(e.target.value)}
          >
            <option value="email">Login with Email</option>
            <option value="phone">Login with Mobile</option>
          </select>

          {/* EMAIL */}
          {method === "email" && (
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              className="form-control mb-3"
              required
              onChange={handleChange}
            />
          )}

          {/* MOBILE */}
          {method === "phone" && (
            <div className="d-flex gap-2 mb-3">
              <select
                name="countryCode"
                className="form-control"
                style={{maxWidth:"120px"}}
                onChange={handleChange}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+971">+971</option>
              </select>

              <input
                type="tel"
                name="phone"
                placeholder="Mobile number"
                className="form-control"
                required
                onChange={handleChange}
              />
            </div>
          )}

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            required
            onChange={handleChange}
          />

          <button type="submit" className="btn auth-btn w-100 mb-3">
            Login
          </button>

          <p className="text-center">
            Don't have an account? <Link to="/register">Register</Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;
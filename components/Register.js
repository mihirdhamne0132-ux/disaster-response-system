import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import "/Users/mihirdhamne/Documents/Projects/disaster-response-system/src/auth.css";

function Register() {
  const navigate = useNavigate();

  /* ---------------- STATES ---------------- */
  const [method, setMethod] = useState("email");
  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);
  const [verifiedContact, setVerifiedContact] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "+91",
    password: "",
    role: "user",
    otp: ""
  });

  /* ---------------- HELPERS ---------------- */

  const getContact = () =>
    method === "email"
      ? form.email.trim()
      : (form.countryCode + form.phone).trim();

  const resetOTPState = () => {
    setOtpSent(false);
    setVerified(false);
    setTimer(0);
    setVerifiedContact("");
    setForm(prev => ({ ...prev, otp: "" }));
  };

  /* Reset when switching method */
  useEffect(() => {
    resetOTPState();
  }, [method, form.email, form.phone]);

  /* Timer */
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ---------------- VALIDATION ---------------- */

  const validateContact = () => {
    const contact = getContact();

    if (!contact) return "Enter email or mobile";

    if (method === "email") {
      if (!/^\S+@\S+\.\S+$/.test(contact)) return "Invalid email format";
    } else {
      if (!/^\+\d{10,15}$/.test(contact)) return "Invalid mobile number";
    }

    return null;
  };

  /* ---------------- SEND OTP ---------------- */
  const sendOTP = async () => {
    const error = validateContact();
    if (error) return toast.error(error);

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5050/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value: getContact() })
      });

      const data = await res.json();

      toast.success(data.message);
      setOtpSent(true);
      setTimer(60);
    } catch {
      toast.error("Server not reachable");
    }

    setLoading(false);
  };

  /* ---------------- VERIFY OTP ---------------- */
  const verifyOTP = async () => {
    if (!form.otp) return toast.error("Enter OTP");

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5050/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact: getContact(), otp: form.otp })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message);
        return;
      }

      toast.success("OTP Verified");
      setVerified(true);
      setVerifiedContact(getContact());
      setTimer(0);

    } catch {
      toast.error("Verification failed");
    }

    setLoading(false);
  };

  /* ---------------- REGISTER ---------------- */
  const handleSubmit = async e => {
    e.preventDefault();

    if (!verified || verifiedContact !== getContact()) {
      toast.error("Please verify OTP for current contact");
      return;
    }

    if (form.password.length < 6)
      return toast.error("Password must be at least 6 characters");

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5050/register", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
          name: form.name.trim(),
          contact: getContact(),
          role: form.role,
          password: form.password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message);
        return;
      }

      toast.success("Registration successful 🎉");
      setTimeout(() => navigate("/login"), 1200);

    } catch {
      toast.error("Server error");
    }

    setLoading(false);
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h3 className="auth-title">Create Account</h3>

        <form onSubmit={handleSubmit}>

          <input name="name" placeholder="Full Name" required
            className="form-control mb-3" onChange={handleChange} />

          <select className="form-control mb-3"
            value={method}
            onChange={e => setMethod(e.target.value)}>
            <option value="email">Email OTP</option>
            <option value="phone">Mobile OTP</option>
          </select>

          {method === "email" && (
            <input type="email" name="email" placeholder="Email"
              className="form-control mb-3" onChange={handleChange} />
          )}

          {method === "phone" && (
            <div className="d-flex gap-2 mb-3">
              <select name="countryCode" className="form-control"
                style={{maxWidth:"120px"}} onChange={handleChange}>
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+971">+971</option>
              </select>

              <input type="tel" name="phone" placeholder="Mobile number"
                className="form-control" onChange={handleChange}/>
            </div>
          )}

          <input type="password" name="password" placeholder="Password"
            required className="form-control mb-3" onChange={handleChange} />

          <select name="role" className="form-control mb-3" onChange={handleChange}>
            <option value="user">Normal User</option>
            <option value="admin">Admin</option>
          </select>

          <button type="button" disabled={loading}
            className="btn btn-secondary w-100 mb-2" onClick={sendOTP}>
            {loading ? "Sending..." : "Send OTP"}
          </button>

          {otpSent && !verified &&
            <div className="text-center text-muted mb-2">
              OTP expires in {timer}s
            </div>
          }

          {otpSent && (
            <input name="otp" placeholder="Enter OTP"
              className="form-control mb-2" onChange={handleChange}/>
          )}

          {otpSent && !verified && (
            <button type="button" disabled={loading}
              className="btn btn-info w-100 mb-3" onClick={verifyOTP}>
              Verify OTP
            </button>
          )}

          <button type="submit" disabled={!verified || loading}
            className="btn auth-btn w-100">
            Register
          </button>

          <p className="text-center mt-3">
            Already have an account? <Link to="/login">Login</Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Register;
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5050;

/* =====================================================
   NORMALIZE CONTACT (EMAIL OR PHONE)
===================================================== */
function normalizeContact(value) {
  if (!value) return value;

  value = value.trim().toLowerCase().replace(/\s+/g, "");

  // email
  if (value.includes("@")) return value;

  // phone
  value = value.replace(/\D/g, "");

  if (value.length === 11 && value.startsWith("0"))
    value = value.slice(1);

  if (value.length === 10)
    value = "91" + value;

  return "+" + value;
}

/* =====================================================
   TEMP DATABASE
===================================================== */
const otpStore = {};
const verifiedContacts = {};
const users = [];

/* =====================================================
   TEST
===================================================== */
app.get("/", (req, res) => {
  res.send("Backend Connected Successfully");
});

/* =====================================================
   SEND OTP
===================================================== */
app.post("/send-otp", (req, res) => {
  let { value } = req.body;

  if (!value)
    return res.status(400).json({ message: "No contact provided" });

  value = normalizeContact(value);

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  otpStore[value] = {
    otp,
    expires: Date.now() + 60000
  };

  console.log(`🔐 OTP for ${value}: ${otp}`);

  res.json({ message: "OTP sent" });
});

/* =====================================================
   VERIFY OTP
===================================================== */
app.post("/verify-otp", (req, res) => {
  let { contact, otp } = req.body;

  contact = normalizeContact(contact);
  const record = otpStore[contact];

  if (!record)
    return res.status(400).json({ success: false, message: "No OTP requested" });

  if (Date.now() > record.expires) {
    delete otpStore[contact];
    return res.status(400).json({ success: false, message: "OTP expired" });
  }

  if (record.otp !== otp)
    return res.status(400).json({ success: false, message: "Incorrect OTP" });

  delete otpStore[contact];
  verifiedContacts[contact] = true;

  res.json({ success: true, message: "OTP verified" });
});

/* =====================================================
   REGISTER
===================================================== */
app.post("/register", async (req, res) => {

  let { name, contact, role, password } = req.body;

  contact = normalizeContact(contact);

  if (!verifiedContacts[contact]) {
    return res.status(403).json({
      message: "OTP verification required before registration"
    });
  }

  if (!name || !contact || !password)
    return res.status(400).json({ message: "Missing required fields" });

  // admin restriction
  if (role === "admin" && contact.includes("@")) {
    if (!contact.endsWith("@disres.com")) {
      return res.status(403).json({
        message: "Only @disres.com email allowed for admin"
      });
    }
  }

  const exists = users.find(u => u.contact === contact);
  if (exists)
    return res.status(400).json({
      message: "Account already exists"
    });

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    name,
    contact,
    role: role || "user",
    password: hashedPassword
  };

  users.push(newUser);
  delete verifiedContacts[contact];

  console.log("👤 Registered:", newUser);

  res.json({ message: "Registration successful" });
});

/* =====================================================
   LOGIN
===================================================== */
app.post("/login", async (req, res) => {
  try {

    let { email, contact, password } = req.body;

    if (email) contact = email;
    contact = normalizeContact(contact);

    const user = users.find(u => u.contact === contact);

    if (!user)
      return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);

    if (!match)
      return res.status(401).json({ message: "Invalid credentials" });

    res.json({
      message: "Login successful",
      user: {
        name: user.name,
        role: user.role,
        contact: user.contact
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   VIEW ALL USERS (DEBUG ONLY)
===================================================== */
app.get("/users", (req, res) => {
  const safeUsers = users.map(u => ({
    name: u.name,
    contact: u.contact,
    role: u.role
  }));

  res.json(safeUsers);
});

// const axios = require("axios");

// /* =====================================================
//    AI DISASTER PREDICTION
// ===================================================== */
// app.post("/ai/predict", async (req, res) => {
//   console.log("AI route called", req.body);

//   try {
//     const { lat, lon } = req.body;

//     if (!lat || !lon) {
//       return res.status(400).json({ message: "Location missing" });
//     }

//     const API_KEY = "d729ac70df0272e5b4ace72cd3183073";

//     const weather = await axios.get(
//       `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
//     );
//     const data = weather.data;

//     const rain = data.rain ? Object.values(data.rain)[0] : 0;
//     const wind = data.wind.speed;
//     const temp = data.main.temp;
//     const humidity = data.main.humidity;

//     let severity = "LOW";
//     let reason = "Normal conditions";

//     if (rain > 20 || humidity > 90) {
//       severity = "HIGH";
//       reason = "Flood risk due to heavy rainfall";
//     }

//     if (wind > 20) {
//       severity = "CRITICAL";
//       reason = "Storm/Cyclone level wind detected";
//     }

//     res.json({
//       severity,
//       reason,
//       weather: { temp, humidity, wind, rain }
//     });

//   } catch (err) {
//     console.log("AI ERROR FULL:", err.response?.data || err.message);
//     res.status(500).json({ message: "Prediction failed" });
//   }
// });

/* ================= START SERVER (ALWAYS LAST) ================= */
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import ReportDisaster from "./components/ReportDisaster";
import VolunteerManagement from "./components/VolunteerManagement";
import ResourceAllocation from "./components/ResourceAllocation";
import AISeverityPrediction from "./components/AISeverityPrediction";
import AlertsAutomation from "./components/AlertsAutomation";
import HeroSection from "./components/HeroSection";
import Login from "./components/Login";
import Register from "./components/Register";
import PrivateRoute from "./components/PrivateRoute";
import PublicRoute from "./components/PublicRoute";
import { LocationProvider } from "./components/LocationContext";

import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


function Layout() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <div className="container mt-4">
        <Routes>

          {/* Public Pages */}
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />

          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />

          {/* Protected Pages */}
          <Route path="/" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />

          <Route path="/report" element={
            <PrivateRoute>
              <ReportDisaster />
            </PrivateRoute>
          } />

          <Route path="/volunteers" element={
            <PrivateRoute>
              <VolunteerManagement />
            </PrivateRoute>
          } />

          <Route path="/resources" element={
            <PrivateRoute>
              <ResourceAllocation />
            </PrivateRoute>
          } />

          <Route path="/ai-severity" element={
            <PrivateRoute>
              <AISeverityPrediction />
            </PrivateRoute>
          } />

          <Route path="/alerts" element={
            <PrivateRoute>
              <AlertsAutomation />
            </PrivateRoute>
          } />

          <Route path="/hero" element={<HeroSection />} />

        </Routes>
      </div>
    </>
  );
}


function App() {
  return (
    <LocationProvider> {/* 🔥 GLOBAL CONTEXT HERE */}
      <Router>
        <Layout />
        <ToastContainer position="top-center" autoClose={2500} />
      </Router>
    </LocationProvider>
  );
}

export default App;
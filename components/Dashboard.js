import React, { useEffect, useContext } from "react";
import SOSButton from "./SOSButton";
import LiveMap from "./LiveMap";
import { toast } from "react-toastify";
import { LocationContext } from "/Users/mihirdhamne/Documents/Projects/disaster-response-system/src/components/LocationContext.js";

function Dashboard() {

  const { location, setLocation } = useContext(LocationContext);

  useEffect(() => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported by your browser");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        setLocation(coords); // 🔥 SAVED GLOBALLY
      },
      (error) => {
        if (error.code === 1) toast.error("Please allow location permission ⚠️");
        else if (error.code === 2) toast.error("Location unavailable");
        else toast.error("Location request timeout");
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return (
    <div>
      <h2 className="text-center mb-4">Emergency Dashboard</h2>

      <SOSButton location={location} />

      {location ? (
        <LiveMap userLocation={location} />
      ) : (
        <p className="text-center text-gray-500">Detecting your live location...</p>
      )}
    </div>
  );
}

export default Dashboard;
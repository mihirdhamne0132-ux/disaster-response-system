import React, { useState, useEffect } from "react";

function AISeverityPrediction() {

  const [coords, setCoords] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ================= GET LIVE LOCATION ================= */
  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    const id = navigator.geolocation.watchPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude
        });
      },
      (err) => {
        console.log(err);
        alert("Please allow location access");
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 }
    );

    return () => navigator.geolocation.clearWatch(id);
  }, []);

  /* ================= AI PREDICTION (FRONTEND ONLY) ================= */
  const predictSeverity = async () => {

    if (!coords) return alert("Fetching location...");

    setLoading(true);

    try {

      // 🔑 PASTE YOUR REAL API KEY HERE
      const API_KEY = "d729ac70df0272e5b4ace72cd3183073";

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${API_KEY}&units=metric`
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Weather API error");
        setLoading(false);
        return;
      }

      /* ---------- AI LOGIC ---------- */
      const rain = data.rain ? Object.values(data.rain)[0] : 0;
      const wind = data.wind.speed;
      const temp = data.main.temp;
      const humidity = data.main.humidity;

      let severity = "LOW";
      let reason = "Normal conditions";

      if (rain > 20 || humidity > 90) {
        severity = "HIGH";
        reason = "Flood risk due to heavy rainfall";
      }

      if (wind > 20) {
        severity = "CRITICAL";
        reason = "Storm/Cyclone level wind detected";
      }

      setResult({
        severity,
        reason,
        weather: { temp, humidity, wind, rain }
      });

    } catch (err) {
      console.log(err);
      alert("Internet connection or API blocked");
    }

    setLoading(false);
  };

  return (
    <div className="card p-4">
      <h3>Live AI Disaster Prediction</h3>

      {coords ? (
        <p>
          📍 Lat: {coords.lat.toFixed(4)} | Lon: {coords.lon.toFixed(4)}
        </p>
      ) : (
        <p>Detecting location...</p>
      )}

      <button className="btn btn-info" onClick={predictSeverity}>
        {loading ? "Analyzing..." : "Analyze My Area"}
      </button>

      {result && (
        <div className="mt-3">
          <h5>Severity: {result.severity}</h5>
          <p>{result.reason}</p>
          <small>
            Temp: {result.weather.temp}°C | Humidity: {result.weather.humidity}% | Wind: {result.weather.wind} m/s | Rain: {result.weather.rain} mm
          </small>
        </div>
      )}
    </div>
  );
}

export default AISeverityPrediction;
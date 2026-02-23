import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icon issue (important in React Leaflet)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

function LiveMap({ userLocation }) {

  const defaultPosition = [20.5937, 78.9629]; // India center

  return (
    <div className="map-container">
      <MapContainer
        center={userLocation ? [userLocation.lat, userLocation.lng] : defaultPosition}
        zoom={userLocation ? 16 : 5}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Show marker only if permission allowed */}
        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]}>
            <Popup>
              📍 You are here <br />
              Latitude: {userLocation.lat.toFixed(5)} <br />
              Longitude: {userLocation.lng.toFixed(5)}
            </Popup>
          </Marker>
        )}

      </MapContainer>
    </div>
  );
}

export default LiveMap;

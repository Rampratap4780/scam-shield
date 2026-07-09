"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Leaflet ka default marker icon Next.js mein broken aata hai, fix karte hain
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const riskColor = {
  High: "#dc2626",
  Medium: "#ca8a04",
  Low: "#16a34a",
};

export default function IncidentMap({ incidents }) {
  return (
    <MapContainer
      center={[22.5, 78.9]} // India center-ish
      zoom={5}
      style={{ height: "500px", width: "100%", borderRadius: "12px" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
      />
      {incidents
        .filter((inc) => inc.lat && inc.lng)
        .map((inc) => (
          <Marker key={inc._id} position={[inc.lat, inc.lng]}>
            <Popup>
              <div style={{ minWidth: "180px" }}>
                <p style={{ fontWeight: "bold", color: riskColor[inc.riskLevel] }}>
                  {inc.riskLevel} Risk — {inc.riskScore}/100
                </p>
                <p style={{ fontSize: "13px", margin: "4px 0" }}>
                  {inc.message.slice(0, 80)}...
                </p>
                <p style={{ fontSize: "12px", color: "#666" }}>{inc.city}</p>
              </div>
            </Popup>
          </Marker>
        ))}
    </MapContainer>
  );
}
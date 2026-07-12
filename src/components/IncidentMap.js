"use client";

import { useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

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
  const mapRef = useRef(null);
  const [active, setActive] = useState(false);

  const enableInteraction = function () {
    setActive(true);
    if (mapRef.current) {
      mapRef.current.dragging.enable();
      mapRef.current.scrollWheelZoom.enable();
      mapRef.current.touchZoom.enable();
      mapRef.current.doubleClickZoom.enable();
    }
  };

  const disableInteraction = function () {
    setActive(false);
    if (mapRef.current) {
      mapRef.current.dragging.disable();
      mapRef.current.scrollWheelZoom.disable();
      mapRef.current.touchZoom.disable();
      mapRef.current.doubleClickZoom.disable();
    }
  };

  return (
    <div
      style={{ position: "relative" }}
      onMouseLeave={disableInteraction}
    >
      <MapContainer
        center={[22.5, 78.9]}
        zoom={5}
        scrollWheelZoom={false}
        dragging={false}
        touchZoom={false}
        doubleClickZoom={false}
        style={{ height: "500px", width: "100%", borderRadius: "12px" }}
        ref={mapRef}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        {incidents
          .filter(function (inc) { return inc.lat && inc.lng; })
          .map(function (inc) {
            return (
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
            );
          })}
      </MapContainer>

      {!active && (
        <div
          onClick={enableInteraction}
          onTouchStart={enableInteraction}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(15, 23, 42, 0.04)",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              background: "white",
              padding: "8px 16px",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: 500,
              color: "#334155",
              boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
            }}
          >
            Tap to interact with map
          </span>
        </div>
      )}

      {active && (
        <button
          onClick={disableInteraction}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 1000,
            background: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: 500,
            color: "#334155",
            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
            cursor: "pointer",
          }}
        >
          Done
        </button>
      )}
    </div>
  );
}
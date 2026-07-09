"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Smartphone, Loader2 } from "lucide-react";

const sampleScamMessages = [
  {
    message: "This is Mumbai Police Cyber Crime unit. Your mobile number is linked to an illegal SIM card racket. Stay on this video call or face immediate arrest.",
    city: "Mumbai", lat: 19.0760, lng: 72.8777,
  },
  {
    message: "URGENT: Your PAN card has been used for a fraudulent transaction of Rs 8,00,000. Contact this number immediately to avoid legal action.",
    city: "Delhi", lat: 28.7041, lng: 77.1025,
  },
  {
    message: "Dear customer, your electricity connection will be disconnected tonight. Pay pending bill via this link to avoid disconnection.",
    city: "Bengaluru", lat: 12.9716, lng: 77.5946,
  },
];

export default function SimulateButton({ onSimulate }) {
  const [loading, setLoading] = useState(false);

  const handleSimulate = async () => {
    setLoading(true);
    const randomMsg =
      sampleScamMessages[Math.floor(Math.random() * sampleScamMessages.length)];

    try {
      await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: randomMsg.message,
          city: randomMsg.city,
          lat: randomMsg.lat,
          lng: randomMsg.lng,
          source: "sms",
        }),
      });
      if (onSimulate) onSimulate();
    } catch (err) {
      console.error("Simulation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={handleSimulate}
      disabled={loading}
      className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white text-sm font-medium px-4 py-2.5 rounded-full transition-colors shadow-sm"
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Smartphone className="w-4 h-4" />
      )}
      Simulate Incoming SMS
    </motion.button>
  );
}
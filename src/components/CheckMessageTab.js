"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Send, Loader2 } from "lucide-react";

export default function CheckMessageTab() {
  const [message, setMessage] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAnalyze = async function () {
    if (!message.trim()) {
      setError("Please paste a message to check");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: message,
          source: "citizen",
          city: "Bhopal",
          phoneNumber: phoneNumber || null,
        }),
      });

      const data = await res.json();

      if (data.status === "success") {
        setResult(data.result);
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = function (level) {
    if (level === "High") return "bg-red-50 border-red-300 text-red-800 shadow-red-200/70";
    if (level === "Medium") return "bg-amber-50 border-amber-300 text-amber-800 shadow-amber-200/70";
    return "bg-emerald-50 border-emerald-300 text-emerald-800 shadow-emerald-200/70";
  };

  const getRiskBarColor = function (level) {
    if (level === "High") return "bg-red-500";
    if (level === "Medium") return "bg-amber-500";
    return "bg-emerald-500";
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-2xl shadow-2xl shadow-slate-200/70 border border-slate-200 p-7 mb-6"
      >
        <label className="block text-sm font-bold text-slate-700 mb-2">
          Paste the suspicious message or call transcript below
        </label>
        <textarea
          value={message}
          onChange={function (e) { setMessage(e.target.value); }}
          placeholder="e.g. This is CBI officer speaking, your Aadhaar is linked to..."
          className="w-full h-36 p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 resize-none text-slate-800 transition-all bg-slate-50 focus:bg-white"
        />

        <input
          type="text"
          value={phoneNumber}
          onChange={function (e) { setPhoneNumber(e.target.value); }}
          placeholder="Sender's phone number (optional)"
          className="w-full p-3 mt-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 text-slate-800 text-sm bg-slate-50 focus:bg-white transition-all"
        />

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="text-red-600 text-sm mt-2 flex items-center gap-1.5"
            >
              <AlertTriangle className="w-4 h-4" />
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAnalyze}
          disabled={loading}
          className="mt-5 w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-300"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Check for Scam
            </>
          )}
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className={"rounded-2xl border-2 p-7 shadow-2xl " + getRiskColor(result.riskLevel)}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">
                Risk Level: {result.riskLevel}
              </h2>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="text-2xl font-bold"
              >
                {result.riskScore}/100
              </motion.span>
            </div>

            <div className="w-full bg-white rounded-full h-3 mb-4 overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: result.riskScore + "%" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={"h-full " + getRiskBarColor(result.riskLevel)}
              />
            </div>

            <p className="mb-4 leading-relaxed">{result.reasoning}</p>

            {result.redFlags && result.redFlags.length > 0 && (
              <div>
                <p className="font-bold mb-2">Red Flags Detected:</p>
                <ul className="space-y-1.5">
                  {result.redFlags.map(function (flag, idx) {
                    return (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + idx * 0.08 }}
                        className="text-sm bg-white/70 rounded-lg px-3 py-2 shadow-sm"
                      >
                        {flag}
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

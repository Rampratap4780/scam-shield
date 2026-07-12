"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  Activity,
  MapPin,
  Radio,
  TrendingUp,
  Clock,
  LayoutDashboard,
  MessageSquareText,
} from "lucide-react";
import StatsCharts from "@/components/StatsCharts";
import SimulateButton from "@/components/SimulateButton";
import CheckMessageTab from "@/components/CheckMessageTab";

const IncidentMap = dynamic(() => import("@/components/IncidentMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] flex items-center justify-center text-slate-400">
      Loading map...
    </div>
  ),
});

export default function Dashboard() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState({ total: 0, highRisk: 0 });
  const [chartData, setChartData] = useState({
    cityStats: [],
    riskDistribution: [],
    dailyTrend: [],
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("overview");

  const fetchIncidents = async function () {
    try {
      const url =
        filter === "All"
          ? "/api/incidents"
          : "/api/incidents?riskLevel=" + filter;
      const res = await fetch(url);
      const data = await res.json();

      if (data.status === "success") {
        setIncidents(data.incidents);
        setStats(data.stats);
      }
    } catch (err) {
      console.error("Failed to fetch incidents:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async function () {
    try {
      const res = await fetch("/api/stats");
      const data = await res.json();
      if (data.status === "success") {
        setChartData({
          cityStats: data.cityStats,
          riskDistribution: data.riskDistribution,
          dailyTrend: data.dailyTrend,
        });
      }
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  };

  useEffect(() => {
    fetchIncidents();
    fetchStats();
    const interval = setInterval(function () {
      fetchIncidents();
      fetchStats();
    }, 10000);
    return function () { clearInterval(interval); };
  }, [filter]);

  const getRiskBadge = function (level) {
    if (level === "High") return "bg-red-50 text-red-700 border-red-200";
    if (level === "Medium") return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  };

  const getRiskDot = function (level) {
    if (level === "High") return "bg-red-500";
    if (level === "Medium") return "bg-amber-500";
    return "bg-emerald-500";
  };

  const formatTime = function (dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 flex items-center justify-between flex-wrap gap-3"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-50 rounded-2xl border border-red-100">
              <ShieldAlert className="w-7 h-7 text-red-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                Scam Shield
              </h1>
              <p className="text-slate-500 text-sm">
                Real-time fraud and scam intelligence
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <SimulateButton
              onSimulate={function () {
                fetchIncidents();
                fetchStats();
              }}
            />
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-full">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-700 text-sm font-medium">
                Live Monitoring
              </span>
            </div>
          </div>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mb-6 bg-white border border-slate-200 rounded-xl p-1.5 w-fit shadow-sm">
          <button
            onClick={function () { setActiveTab("overview"); }}
            className={"flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all " + (activeTab === "overview" ? "bg-blue-600 text-white shadow-md" : "text-slate-500 hover:bg-slate-50")}
          >
            <LayoutDashboard className="w-4 h-4" /> Overview
          </button>
          <button
            onClick={function () { setActiveTab("check"); }}
            className={"flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all " + (activeTab === "check" ? "bg-blue-600 text-white shadow-md" : "text-slate-500 hover:bg-slate-50")}
          >
            <MessageSquareText className="w-4 h-4" /> Check Message
          </button>
        </div>

        {activeTab === "overview" ? (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                {
                  label: "Total Incidents",
                  value: stats.total,
                  icon: Activity,
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                  border: "border-blue-100",
                },
                {
                  label: "High Risk Alerts",
                  value: stats.highRisk,
                  icon: ShieldAlert,
                  color: "text-red-600",
                  bg: "bg-red-50",
                  border: "border-red-100",
                },
                {
                  label: "Detection Engine",
                  value: "AI-Powered",
                  icon: TrendingUp,
                  color: "text-purple-600",
                  bg: "bg-purple-50",
                  border: "border-purple-100",
                  isText: true,
                },
              ].map(function (card, i) {
                const CardIcon = card.icon;
                return (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -3, boxShadow: "0 10px 25px -5px rgba(0,0,0,0.08)" }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className={"rounded-2xl border " + card.border + " " + card.bg + " p-5 shadow-sm"}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-500 text-sm mb-1">{card.label}</p>
                        <p className={"text-3xl font-bold " + card.color}>
                          {card.isText ? card.value : (
                            <motion.span
                              key={card.value}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                            >
                              {card.value}
                            </motion.span>
                          )}
                        </p>
                      </div>
                      <CardIcon className={"w-8 h-8 " + card.color + " opacity-80"} />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-white border border-slate-200 rounded-2xl p-5 mb-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-semibold text-slate-800">
                    Geospatial Fraud Hotspots
                  </h2>
                </div>
                <span className="text-xs text-slate-400">Click map to zoom/pan</span>
              </div>
              <div className="rounded-xl overflow-hidden">
                <IncidentMap incidents={incidents} />
              </div>
            </motion.div>

            {/* Stats Charts */}
            <StatsCharts {...chartData} />

            {/* Filter Buttons */}
            <div className="flex gap-2 mb-4 flex-wrap">
              {["All", "High", "Medium", "Low"].map(function (level) {
                return (
                  <motion.button
                    key={level}
                    whileTap={{ scale: 0.95 }}
                    onClick={function () { setFilter(level); }}
                    className={"px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 " + (filter === level ? "bg-blue-600 text-white shadow-md shadow-blue-200" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50")}
                  >
                    {level}
                  </motion.button>
                );
              })}
            </div>

            {/* Incidents List */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            >
              {loading ? (
                <div className="p-10 text-center text-slate-400 flex items-center justify-center gap-2">
                  <Radio className="w-4 h-4 animate-spin" />
                  Loading incidents...
                </div>
              ) : incidents.length === 0 ? (
                <p className="p-10 text-center text-slate-400">
                  No incidents found for this filter.
                </p>
              ) : (
                <>
                  {/* Desktop Table */}
                  <div className="hidden sm:block overflow-x-auto">
                    <table className="w-full text-sm min-w-[640px]">
                      <thead className="bg-slate-50 text-slate-500 text-left">
                        <tr>
                          <th className="p-4 font-medium">
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" /> Time
                            </span>
                          </th>
                          <th className="p-4 font-medium">Message</th>
                          <th className="p-4 font-medium">Risk</th>
                          <th className="p-4 font-medium">Score</th>
                          <th className="p-4 font-medium">City</th>
                          <th className="p-4 font-medium">Source</th>
                        </tr>
                      </thead>
                      <tbody>
                        <AnimatePresence>
                          {incidents.map(function (incident, idx) {
                            return (
                              <motion.tr
                                key={incident._id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: idx * 0.03 }}
                                className="border-t border-slate-100 hover:bg-slate-50 transition-colors"
                              >
                                <td className="p-4 text-slate-400 whitespace-nowrap">
                                  {formatTime(incident.createdAt)}
                                </td>
                                <td className="p-4 max-w-xs truncate text-slate-700">
                                  {incident.message}
                                </td>
                                <td className="p-4">
                                  <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border " + getRiskBadge(incident.riskLevel)}>
                                    <span className={"w-1.5 h-1.5 rounded-full " + getRiskDot(incident.riskLevel)} />
                                    {incident.riskLevel}
                                  </span>
                                </td>
                                <td className="p-4 font-semibold text-slate-700">
                                  {incident.riskScore}
                                </td>
                                <td className="p-4 text-slate-500">{incident.city}</td>
                                <td className="p-4 text-slate-400 capitalize">
                                  {incident.source}
                                </td>
                              </motion.tr>
                            );
                          })}
                        </AnimatePresence>
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card List */}
                  <div className="sm:hidden divide-y divide-slate-100">
                    <AnimatePresence>
                      {incidents.map(function (incident, idx) {
                        return (
                          <motion.div
                            key={incident._id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.03 }}
                            className="p-4"
                          >
                            <div className="flex items-center justify-between mb-2 gap-2">
                              <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border " + getRiskBadge(incident.riskLevel)}>
                                <span className={"w-1.5 h-1.5 rounded-full " + getRiskDot(incident.riskLevel)} />
                                {incident.riskLevel} · {incident.riskScore}
                              </span>
                              <span className="text-xs text-slate-400 flex items-center gap-1 whitespace-nowrap">
                                <Clock className="w-3 h-3" />
                                {formatTime(incident.createdAt)}
                              </span>
                            </div>
                            <p className="text-sm text-slate-700 mb-2 line-clamp-2">
                              {incident.message}
                            </p>
                            <div className="flex items-center gap-3 text-xs text-slate-400">
                              <span>{incident.city}</span>
                              <span>·</span>
                              <span className="capitalize">{incident.source}</span>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                </>
              )}
            </motion.div>
          </>
        ) : (
          <CheckMessageTab />
        )}
      </div>
    </main>
  );
}
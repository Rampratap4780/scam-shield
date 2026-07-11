"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  MessageSquareWarning,
  PhoneOff,
  Link2,
  Map,
  Download,
  Globe,
  ArrowRight,
  Smartphone,
  Brain,
  Bell,
  Quote,
} from "lucide-react";

import Dashboard from "./dashboard/page";

export default function WelcomePage() {
  const features = [
    {
      icon: MessageSquareWarning,
      title: "Real-time SMS Detection",
      desc: "Scans incoming messages the moment they arrive using AI trained on real scam patterns.",
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
      shadow: "shadow-blue-200/70",
    },
    {
      icon: PhoneOff,
      title: "Known Scam Number Alerts",
      desc: "Warns you before you answer a caller already reported by other citizens.",
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
      shadow: "shadow-red-200/70",
    },
    {
      icon: Link2,
      title: "Link Safety Check",
      desc: "Resolves shortened links and verifies them against known threat databases.",
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
      shadow: "shadow-amber-200/70",
    },
    {
      icon: Map,
      title: "Law Enforcement Intelligence",
      desc: "Live geospatial fraud hotspot map, built for police and cybercrime cells.",
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-200",
      shadow: "shadow-purple-200/70",
    },
  ];

  const stats = [
    { value: "1.14M+", label: "Cybercrime reports in India, 2023" },
    { value: "Rs 1776cr", label: "Lost to digital arrest scams" },
    { value: "Under 1s", label: "To analyze a message" },
  ];

  const steps = [
    {
      icon: Smartphone,
      title: "Message or call arrives",
      desc: "SMS and calls are picked up automatically in the background.",
    },
    {
      icon: Brain,
      title: "AI analyzes instantly",
      desc: "Content, links and caller history are checked against scam patterns.",
    },
    {
      icon: Bell,
      title: "You get warned",
      desc: "A clear alert tells you the risk before you respond.",
    },
  ];

  const scrollToOptions = function () {
    const el = document.getElementById("options");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <section className="text-center px-6 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-700 mb-6 shadow-2xl shadow-blue-300"
        >
          <ShieldCheck className="w-10 h-10 text-white" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl font-bold text-slate-900 mb-4"
        >
          Scam Shield
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-slate-500 max-w-xl mx-auto mb-8 leading-relaxed"
        >
          AI-powered protection against digital arrest scams, fraud calls and
          phishing links, built for citizens and law enforcement.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={scrollToOptions}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold shadow-2xl shadow-blue-300 inline-flex items-center gap-2"
        >
          Get Started <ArrowRight className="w-4 h-4" />
        </motion.button>
      </section>

      <section className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-4 mb-24">
        {stats.map(function (stat, i) {
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-xl shadow-slate-200/70"
            >
              <p className="text-3xl font-bold bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-xs text-slate-500 mt-2">{stat.label}</p>
            </motion.div>
          );
        })}
      </section>

      <section className="max-w-5xl mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            What Scam Shield Does
          </h2>
          <p className="text-slate-500 text-sm">
            Four layers of protection working together, automatically.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {features.map(function (f, i) {
            const IconComponent = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={"rounded-2xl border-2 " + f.border + " " + f.bg + " p-6 cursor-default shadow-xl " + f.shadow}
              >
                <div className={"inline-flex p-3 rounded-xl bg-white " + f.color + " shadow-md mb-4"}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-800 mb-1.5 text-lg">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 mb-24">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-3xl font-bold text-slate-900 text-center mb-12"
        >
          How It Works
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
          {steps.map(function (step, i) {
            const StepIcon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="relative bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-xl shadow-slate-200/70"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center text-sm font-bold shadow-lg shadow-blue-300">
                  {i + 1}
                </div>
                <div className="inline-flex p-3 rounded-xl bg-blue-50 text-blue-600 mb-4 mt-3">
                  <StepIcon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-br from-slate-50 to-blue-50 border border-slate-200 rounded-2xl p-8 shadow-xl shadow-slate-200/70 text-center"
        >
          <Quote className="w-8 h-8 text-blue-500 mx-auto mb-4" />
          <p className="text-slate-700 text-lg leading-relaxed italic mb-4">
            Digital arrest scams defrauded citizens of over Rs 1,776 crore in
            just nine months. Detection at the point of contact, not the
            point of complaint, is what actually prevents mass victimisation.
          </p>
          <p className="text-slate-400 text-sm">
            Based on Ministry of Home Affairs data, 2024
          </p>
        </motion.div>
      </section>

      <section id="options" className="max-w-4xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            How Would You Like to Use It?
          </h2>
          <p className="text-slate-500 text-sm">
            Pick automatic protection, or check messages directly on the web.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, y: -4 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white p-8 text-center shadow-2xl shadow-blue-200/70"
          >
            <div className="inline-flex p-4 rounded-2xl bg-blue-100 text-blue-600 mb-4">
              <Download className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-slate-800 text-xl mb-2">
              Automatic Protection
            </h3>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              Download the Android app. It scans SMS and calls in the
              background, no action needed from you.
            </p>
            <motion.a
              href="/download"
              whileTap={{ scale: 0.97 }}
              className="block w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-3 rounded-xl font-semibold transition-colors shadow-lg shadow-blue-300"
            >
              Download App
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, y: -4 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white p-8 text-center shadow-2xl shadow-purple-200/70"
          >
            <div className="inline-flex p-4 rounded-2xl bg-purple-100 text-purple-600 mb-4">
              <Globe className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-slate-800 text-xl mb-2">
              Use Directly on Web
            </h3>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              Paste a suspicious message or number and get an instant AI risk
              check.
            </p>
            <motion.a
              href="/dashboard"
              whileTap={{ scale: 0.97 }}
              className="block w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white py-3 rounded-xl font-semibold transition-colors shadow-lg shadow-purple-300"
            >
              Check a Message
            </motion.a>
          </motion.div>
        </div>

        <div className="text-center mt-8">
          <a href="/dashboard" className="text-slate-400 text-sm hover:text-slate-600 hover:underline">
            Law Enforcement Dashboard
          </a>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center">
        <p className="text-slate-400 text-xs">
          Built for ET AI Hackathon 2026 — AI for Digital Public Safety
        </p>
      </footer>
    </main>
  );
}
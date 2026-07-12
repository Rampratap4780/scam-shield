"use client";

import { motion } from "framer-motion";
import {
  Download,
  ShieldCheck,
  Smartphone,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";

export default function DownloadPage() {
  const steps = [
    {
      title: "Download the APK",
      desc: "Tap the download button below to get the Scam Shield app file.",
    },
    {
      title: "Allow installation",
      desc: "Your phone may ask to allow install from this source — tap Allow, then Install.",
    },
    {
      title: "Open the app",
      desc: "Launch Scam Shield from your app drawer once installed.",
    },
    {
      title: "Enable protection",
      desc: "Tap Enable Protection and allow SMS, Call and Notification permissions.",
    },
  ];

  return (
    <main className="min-h-screen bg-white py-16 px-6">
      <div className="max-w-2xl mx-auto">
        <a href="/" className="inline-flex items-center gap-1.5 text-slate-400 text-sm hover:text-slate-600 mb-8"><ArrowLeft className="w-4 h-4" /> Back to home</a>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 mb-4 shadow-xl shadow-blue-200">
            <Smartphone className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Get Automatic Protection
          </h1>
          <p className="text-slate-500 max-w-md mx-auto">
            Install the Android app to scan SMS and calls in the background,
            with no action needed from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 rounded-2xl p-8 text-center shadow-2xl shadow-blue-200/70 mb-10"
        >
          <ShieldCheck className="w-10 h-10 text-blue-600 mx-auto mb-3" />
          <p className="font-semibold text-slate-800 mb-1">Scam Shield v1.0</p>
          <p className="text-xs text-slate-500 mb-6">
            Android 8.0 or higher — Free
          </p>
          <a href="/app-debug.apk" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-300"><Download className="w-4 h-4" /> Download APK</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-10"
        >
          <h2 className="text-lg font-bold text-slate-800 mb-5">
            Setup in 4 steps
          </h2>
          <div className="space-y-4">
            {steps.map(function (step, i) {
              return (
                <div
                  key={step.title}
                  className="flex gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm mb-0.5">
                      {step.title}
                    </p>
                    <p className="text-sm text-slate-500">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800">
            This app requests SMS, Call Log and Notification permissions to
            detect scams in real time. It only reads message and caller
            metadata for analysis and never shares your data beyond scam
            detection.
          </p>
        </motion.div>

        <div className="text-center mt-10">
          <a href="/dashboard" className="text-slate-400 text-sm hover:text-slate-600 hover:underline">Prefer not to install anything? Check messages on the web instead</a>
        </div>
      </div>
    </main>
  );
}
import mongoose from "mongoose";

const IncidentSchema = new mongoose.Schema({
  message: { type: String, required: true },
  riskScore: { type: Number, required: true },
  riskLevel: { type: String, enum: ["Low", "Medium", "High"], required: true },
  redFlags: { type: [String], default: [] },
  reasoning: { type: String, default: "" },
  city: { type: String, default: "Unknown" },
  lat: { type: Number, default: null },
  phoneNumber: { type: String, default: null },
  lng: { type: Number, default: null },
  source: { type: String, enum: ["citizen", "sms"], default: "citizen" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Incident || mongoose.model("Incident", IncidentSchema);
import mongoose from "mongoose";

const ScamNumberSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  reportCount: { type: Number, default: 1 },
  riskLevel: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  linkedIncidents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Incident" }],
  firstReportedAt: { type: Date, default: Date.now },
  lastReportedAt: { type: Date, default: Date.now },
});

export default mongoose.models.ScamNumber ||
  mongoose.model("ScamNumber", ScamNumberSchema);
import connectDB from "@/lib/mongodb";
import Incident from "@/models/Incident";
import { NextResponse } from "next/server";

const dummyIncidents = [
  {
    message: "This is ED officer speaking. Your bank account is under investigation for money laundering. Stay on this video call.",
    riskScore: 92, riskLevel: "High",
    redFlags: ["ED officer impersonation", "video call demand", "investigation threat"],
    reasoning: "Classic digital arrest scam pattern with government official impersonation.",
    city: "Delhi", lat: 28.7041, lng: 77.1025, source: "citizen",
  },
  {
    message: "Your parcel contains illegal substances and has been flagged by Customs. Pay Rs 15,000 fine immediately or face arrest.",
    riskScore: 88, riskLevel: "High",
    redFlags: ["fake courier scam", "customs impersonation", "immediate payment demand"],
    reasoning: "Fake courier/customs scam demanding urgent payment under threat.",
    city: "Mumbai", lat: 19.0760, lng: 72.8777, source: "sms",
  },
  {
    message: "Congratulations! Your number won Rs 10,00,000 in Kaun Banega Crorepati lucky draw. Share OTP to claim.",
    riskScore: 90, riskLevel: "High",
    redFlags: ["lottery scam", "OTP request"],
    reasoning: "Lottery scam requesting OTP, a common tactic for account takeover.",
    city: "Bengaluru", lat: 12.9716, lng: 77.5946, source: "citizen",
  },
  {
    message: "Hi, please send me the quarterly report by tomorrow morning.",
    riskScore: 5, riskLevel: "Low",
    redFlags: [],
    reasoning: "Normal work-related message with no scam indicators.",
    city: "Kolkata", lat: 22.5726, lng: 88.3639, source: "citizen",
  },
  {
    message: "Your electricity bill is overdue, connection will be cut in 2 hours. Click link to pay immediately.",
    riskScore: 75, riskLevel: "Medium",
    redFlags: ["urgency tactic", "suspicious payment link", "utility scam"],
    reasoning: "Common utility bill scam using urgency to pressure quick payment.",
    city: "Chennai", lat: 13.0827, lng: 80.2707, source: "sms",
  },
  {
    message: "This is CBI Cyber Cell. An FIR has been filed against your Aadhaar number. Transfer funds to a safe government account.",
    riskScore: 97, riskLevel: "High",
    redFlags: ["CBI impersonation", "FIR threat", "fund transfer demand"],
    reasoning: "High-confidence digital arrest scam with severe threat language.",
    city: "Hyderabad", lat: 17.3850, lng: 78.4867, source: "citizen",
  },
  {
    message: "Are we still on for the meeting tomorrow at 10am?",
    riskScore: 3, riskLevel: "Low",
    redFlags: [],
    reasoning: "Routine scheduling message, no risk indicators found.",
    city: "Pune", lat: 18.5204, lng: 73.8567, source: "citizen",
  },
  {
    message: "Your SIM card will be blocked in 24 hours due to KYC non-compliance. Call this number urgently to verify.",
    riskScore: 68, riskLevel: "Medium",
    redFlags: ["fake KYC threat", "urgency", "callback scam"],
    reasoning: "Fake telecom KYC scam pressuring victim to call a fraudulent number.",
    city: "Jaipur", lat: 26.9124, lng: 75.7873, source: "sms",
  },
];

export async function POST() {
  try {
    await connectDB();
    await Incident.insertMany(dummyIncidents);
    return NextResponse.json({
      status: "success",
      message: `${dummyIncidents.length} dummy incidents seeded across cities`,
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500 }
    );
  }
}
import connectDB from "@/lib/mongodb";
import Incident from "@/models/Incident";
import ScamNumber from "@/models/ScamNumber";
import { analyzeMessageForScam } from "@/lib/gemini";
import { analyzeLinksInMessage } from "@/lib/linkChecker";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { message, city, lat, lng, source, phoneNumber } = body;

    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { status: "error", message: "Message text is required" },
        { status: 400 }
      );
    }

    // Step 0: Message mein links check karo (extract + resolve + Safe Browsing)
    const linkInfo = await analyzeLinksInMessage(message);

    // Step 1: Gemini se analyze karwao (link info ke saath)
    const analysis = await analyzeMessageForScam(message, linkInfo);

    // Step 2: DB mein save karo
    await connectDB();
    const newIncident = await Incident.create({
      message,
      riskScore: analysis.riskScore,
      riskLevel: analysis.riskLevel,
      redFlags: analysis.redFlags,
      reasoning: analysis.reasoning,
      city: city || "Unknown",
      lat: lat || null,
      lng: lng || null,
      source: source || "citizen",
      phoneNumber: phoneNumber || null,
    });

    // Step 3: Agar phone number diya gaya hai aur risk High hai,
    // toh ScamNumber collection ko update/create karo (auto-flagging)
    if (phoneNumber && analysis.riskLevel === "High") {
      const existing = await ScamNumber.findOne({ phoneNumber });

      if (existing) {
        existing.reportCount += 1;
        existing.lastReportedAt = new Date();
        existing.linkedIncidents.push(newIncident._id);
        if (existing.reportCount >= 3) existing.riskLevel = "High";
        await existing.save();
      } else {
        await ScamNumber.create({
          phoneNumber,
          reportCount: 1,
          riskLevel: "Medium",
          linkedIncidents: [newIncident._id],
        });
      }
    }

    // Step 4: Result wapas bhejo
    return NextResponse.json({
      status: "success",
      result: {
        riskScore: analysis.riskScore,
        riskLevel: analysis.riskLevel,
        redFlags: analysis.redFlags,
        reasoning: analysis.reasoning,
        incidentId: newIncident._id,
        linkAnalysis: linkInfo,
      },
    });
  } catch (error) {
    console.error("Analyze route error:", error);
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500 }
    );
  }
}
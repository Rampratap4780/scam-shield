import connectDB from "@/lib/mongodb";
import Incident from "@/models/Incident";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const riskLevel = searchParams.get("riskLevel"); // Low, Medium, High
    const city = searchParams.get("city");
    const limit = parseInt(searchParams.get("limit")) || 50;

    const filter = {};
    if (riskLevel) filter.riskLevel = riskLevel;
    if (city) filter.city = city;

    const incidents = await Incident.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit);

    // Kuch quick stats bhi bhej dete hain, dashboard mein directly use ho jayenge
    const totalCount = await Incident.countDocuments();
    const highRiskCount = await Incident.countDocuments({ riskLevel: "High" });

    return NextResponse.json({
      status: "success",
      count: incidents.length,
      stats: {
        total: totalCount,
        highRisk: highRiskCount,
      },
      incidents,
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500 }
    );
  }
}
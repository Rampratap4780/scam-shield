import connectDB from "@/lib/mongodb";
import Incident from "@/models/Incident";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    // City-wise incident count (map/heatmap ke liye)
    const cityStats = await Incident.aggregate([
      {
        $group: {
          _id: "$city",
          count: { $sum: 1 },
          avgRiskScore: { $avg: "$riskScore" },
          lat: { $first: "$lat" },
          lng: { $first: "$lng" },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // Risk level distribution (pie/bar chart ke liye)
    const riskDistribution = await Incident.aggregate([
      {
        $group: {
          _id: "$riskLevel",
          count: { $sum: 1 },
        },
      },
    ]);

    // Daily trend (last 7 days)
    const dailyTrend = await Incident.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return NextResponse.json({
      status: "success",
      cityStats,
      riskDistribution,
      dailyTrend,
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500 }
    );
  }
}
import connectDB from "@/lib/mongodb";
import ScamNumber from "@/models/ScamNumber";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const phoneNumber = searchParams.get("phoneNumber");

    if (!phoneNumber) {
      return NextResponse.json(
        { status: "error", message: "phoneNumber query param required" },
        { status: 400 }
      );
    }

    const record = await ScamNumber.findOne({ phoneNumber });

    if (record) {
      return NextResponse.json({
        status: "success",
        isFlagged: true,
        reportCount: record.reportCount,
        riskLevel: record.riskLevel,
      });
    }

    return NextResponse.json({
      status: "success",
      isFlagged: false,
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500 }
    );
  }
}
import { NextRequest, NextResponse } from "next/server";
import Booking from "@/app/models/Booking";
import dbConnect from "@/lib/mongoose";

export async function GET() {
  try {
    await dbConnect();
    const bookings = await (Booking as any).find().sort({ createdAt: -1 });
    return NextResponse.json(bookings, { status: 200 });
  } catch (error) {
    console.error("Error fetching admin bookings:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
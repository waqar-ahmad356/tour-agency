import { NextRequest, NextResponse } from "next/server";
import Tour from "@/app/models/Tour";
import dbConnect from "@/lib/mongoose";

export async function GET() {
  try {
    await dbConnect();
    const tours = await (Tour as any).find().populate('category', 'name').sort({ _id: 1 });
    return NextResponse.json(tours, { status: 200 });
  } catch (error) {
    console.error("Error fetching admin tours:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const data = await request.json();

    if (!data.title || !data.description || !data.price || !data.image || !data.location || !data.category) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    // Generate tour ID
    const tourCount = await (Tour as any).countDocuments();
    const tourId = `tour-${tourCount + 1}`;

    const newTour = await (Tour as any).create({
      _id: tourId,
      ...data
    });

    return NextResponse.json(newTour, { status: 201 });
  } catch (error) {
    console.error("Error creating tour:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
import Booking from "@/app/models/Booking";
import dbConnect from "@/lib/mongoose";
import { NextResponse } from "next/server";
import { Types } from "mongoose";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id: bookingId } = await params;

    if (!Types.ObjectId.isValid(bookingId)) {
      return NextResponse.json(
        { message: "Invalid booking ID format" },
        { status: 400 }
      );
    }

    const booking = await (Booking as any).findById(bookingId);

    if (!booking) {
      return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json(booking, { status: 200 });
  } catch (error: any) {
    console.error("GET booking error:", error);
    return NextResponse.json(
      { message: "Error fetching booking", error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id: bookingId } = await params;
    const updateData = await req.json();

    if (!Types.ObjectId.isValid(bookingId)) {
      return NextResponse.json(
        { message: "Invalid booking ID format" },
        { status: 400 }
      );
    }

    const booking = await (Booking as any).findByIdAndUpdate(
      bookingId,
      updateData,
      { new: true, runValidators: true }
    );

    if (!booking) {
      return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Booking updated successfully", booking },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("PUT booking error:", error);
    return NextResponse.json(
      { message: "Error updating booking", error: error.message },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id: bookingId } = await params;
    
    let requestBody;
    try {
      requestBody = await req.json();
    } catch (parseError) {
      return NextResponse.json(
        { message: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    const { status } = requestBody;

    if (!Types.ObjectId.isValid(bookingId)) {
      return NextResponse.json(
        { message: "Invalid booking ID format" },
        { status: 400 }
      );
    }

    const booking = await (Booking as any).findByIdAndUpdate(
      bookingId,
      { status: status || "cancelled" },
      { new: true }
    );

    if (!booking) {
      return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Booking status updated successfully", booking },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("PATCH booking error:", error);
    return NextResponse.json(
      { message: "Error updating booking status", error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id: bookingId } = await params;

    if (!Types.ObjectId.isValid(bookingId)) {
      return NextResponse.json(
        { message: "Invalid booking ID format" },
        { status: 400 }
      );
    }

    const booking = await (Booking as any).findByIdAndDelete(bookingId);

    if (!booking) {
      return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Booking deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("DELETE booking error:", error);
    return NextResponse.json(
      { message: "Error deleting booking", error: error.message },
      { status: 500 }
    );
  }
}
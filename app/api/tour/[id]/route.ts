import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongoose";
import Tour from "@/app/models/Tour";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    
    const { id } = await params;
    console.log("=== DEBUG INFO ===");
    console.log("1. Received ID:", id);
    console.log("2. ID type:", typeof id);
    
    // Check what's in the database
    const allTours = await (Tour as any).find({}).lean();
    console.log("3. All tour IDs in DB:", allTours.map(t => t._id));
    
    // Try the query
    const tour = await (Tour as any).findById(id).lean();
    console.log("4. Query result:", tour);
    
    // Alternative query method
    const tour2 = await (Tour as any).findOne({ _id: id }).lean();
    console.log("5. Alternative query result:", tour2);

    if (!tour && !tour2) {
      return NextResponse.json({ 
        message: "Tour not found",
        searchedFor: id,
        availableIds: allTours.map(t => t._id)
      }, { status: 404 });
    }

    return NextResponse.json(tour || tour2, { status: 200 });
  } catch (error) {
    console.error("Error fetching tour:", error);
    return NextResponse.json({ 
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error" 
    }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;
    const data = await req.json();

    const updatedTour = await (Tour as any).findByIdAndUpdate(id, data, { new: true });
    
    if (!updatedTour) {
      return NextResponse.json({ message: "Tour not found" }, { status: 404 });
    }

    return NextResponse.json(updatedTour, { status: 200 });
  } catch (error) {
    console.error("Error updating tour:", error);
    return NextResponse.json({ 
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error" 
    }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const deletedTour = await (Tour as any).findByIdAndDelete(id);
    
    if (!deletedTour) {
      return NextResponse.json({ message: "Tour not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Tour deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error deleting tour:", error);
    return NextResponse.json({ 
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error" 
    }, { status: 500 });
  }
}
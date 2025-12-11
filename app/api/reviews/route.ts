import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongoose";
import Review from "@/app/models/Review";

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const { tourId, userId, userName, userEmail, rating, comment, images } = body;

    if (!tourId || !userId || !userName || !userEmail || !rating || !comment) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { message: "Rating must be between 1 and 5" },
        { status: 400 }
      );
    }

    const review = new Review({
      tourId,
      userId,
      userName,
      userEmail,
      rating,
      comment,
      images: images || [],
    });

    await review.save();

    return NextResponse.json(
      { message: "Review created successfully", review },
      { status: 201 }
    );
  } catch (error) {
    console.error("Review creation error:", error);
    return NextResponse.json(
      { message: "Failed to create review" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const tourId = searchParams.get("tourId");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    if (!tourId) {
      return NextResponse.json(
        { message: "Tour ID is required" },
        { status: 400 }
      );
    }

    const skip = (page - 1) * limit;
    
    const reviews = await (Review as any).find({ tourId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalReviews = await (Review as any).countDocuments({ tourId });
    const avgRating = await (Review as any).aggregate([
      { $match: { tourId } },
      { $group: { _id: null, avgRating: { $avg: "$rating" } } }
    ]);

    return NextResponse.json({
      reviews,
      totalReviews,
      averageRating: avgRating[0]?.avgRating || 0,
      currentPage: page,
      totalPages: Math.ceil(totalReviews / limit),
    });
  } catch (error) {
    console.error("Reviews fetch error:", error);
    return NextResponse.json(
      { message: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}
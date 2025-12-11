import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongoose";
import Tour from "@/app/models/Tour";
import Category from "@/app/models/Category";
import mongoose from "mongoose";

// GET all tours with advanced filtering
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    
    // Extract filter parameters
    const category = searchParams.get('category');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const duration = searchParams.get('duration');
    const difficulty = searchParams.get('difficulty');
    const maxGroupSize = searchParams.get('maxGroupSize');
    const availableDate = searchParams.get('availableDate');
    
    let query: any = {};
    
    // Category filter
    if (category && category !== 'All' && category !== '') {
      // Check if category is a valid ObjectId
      if (mongoose.Types.ObjectId.isValid(category)) {
        query.category = new mongoose.Types.ObjectId(category);
      } else {
        // If not ObjectId, search by category name
        const categoryDoc = await (Category as any).findOne({ name: { $regex: category, $options: 'i' } });
        if (categoryDoc) {
          query.category = categoryDoc._id;
        }
      }
    }
    
    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }
    
    // Duration filter
    if (duration && duration !== '') {
      if (duration === '1') {
        query.duration = 1;
      } else if (duration === '2-3') {
        query.duration = { $gte: 2, $lte: 3 };
      } else if (duration === '4-7') {
        query.duration = { $gte: 4, $lte: 7 };
      } else if (duration === '8+') {
        query.duration = { $gte: 8 };
      }
    }
    
    // Difficulty filter
    if (difficulty && difficulty !== '') {
      query.difficulty = difficulty;
    }
    
    // Group size filter
    if (maxGroupSize) {
      query.maxGroupSize = { $lte: parseInt(maxGroupSize) };
    }
    
    // Available date filter
    if (availableDate) {
      query.availableDates = { $gte: new Date(availableDate) };
    }
    
    const tours = await (Tour as any).find(query).populate('category', 'name');
    return NextResponse.json(tours, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

// POST a new tour
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const data = await req.json();

    if (!data.title || !data.description || !data.price || !data.image || !data.category) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const newTour = await (Tour as any).create(data);
    return NextResponse.json(newTour, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

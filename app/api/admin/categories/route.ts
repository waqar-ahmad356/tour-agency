import { NextRequest, NextResponse } from "next/server";
import Category from "@/app/models/Category";
import dbConnect from "@/lib/mongoose";

export async function GET() {
  try {
    await dbConnect();
    const categories = await (Category as any).find().sort({ createdAt: -1 });
    return NextResponse.json(categories, { status: 200 });
  } catch (error) {
    console.error("Error fetching admin categories:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const data = await request.json();

    if (!data.name) {
      return NextResponse.json({ message: "Category name is required" }, { status: 400 });
    }

    const newCategory = await (Category as any).create(data);
    return NextResponse.json(newCategory, { status: 201 });
  } catch (error: any) {
    if (error.code === 11000) {
      return NextResponse.json({ message: "Category already exists" }, { status: 400 });
    }
    console.error("Error creating category:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
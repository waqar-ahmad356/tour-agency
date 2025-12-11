import { NextRequest, NextResponse } from "next/server";
import Category from "@/app/models/Category";
import dbConnect from "@/lib/mongoose";

// Category management API routes

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const data = await request.json();
    const { id } = await params;

    if (!data.name) {
      return NextResponse.json({ message: "Category name is required" }, { status: 400 });
    }

    const updatedCategory = await (Category as any).findByIdAndUpdate(id, data, { new: true });
    
    if (!updatedCategory) {
      return NextResponse.json({ message: "Category not found" }, { status: 404 });
    }

    return NextResponse.json(updatedCategory, { status: 200 });
  } catch (error: any) {
    if (error.code === 11000) {
      return NextResponse.json({ message: "Category name already exists" }, { status: 400 });
    }
    console.error("Error updating category:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;

    const deletedCategory = await (Category as any).findByIdAndDelete(id);
    
    if (!deletedCategory) {
      return NextResponse.json({ message: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Category deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error deleting category:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
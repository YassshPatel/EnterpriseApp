import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Menu from "@/models/Menu";

export const dynamic = 'force-dynamic';

// Connect to MongoDB
const connectMongo = async () => {
  if (mongoose.connections[0].readyState) {
    return;
  }
  
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable in .env.local");
  }
  
  await mongoose.connect(MONGODB_URI);
};

// ✅ FIXED: params is NOT a Promise
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params; // no await needed
    const data = await request.json();
    await connectMongo();

    const updatedItem = await Menu.findByIdAndUpdate(id, data, { new: true });

    if (!updatedItem) {
      return NextResponse.json({ error: "Menu item not found" }, { status: 404 });
    }

    return NextResponse.json(updatedItem, { status: 200 });
  } catch (error: any) {
    console.error("Error updating menu item:", error);

    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err: any) => err.message);
      return NextResponse.json({ error: errors.join(", ") }, { status: 400 });
    }

    return NextResponse.json(
      { error: error.message || "Failed to update item" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params; // ✅ no await
    await connectMongo();

    const deleted = await Menu.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Item deleted" }, { status: 200 });
  } catch (error: any) {
    console.error("Error deleting menu item:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete item" },
      { status: 500 }
    );
  }
}

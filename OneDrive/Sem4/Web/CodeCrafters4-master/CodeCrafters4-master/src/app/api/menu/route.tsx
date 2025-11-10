import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Menu from "@/models/Menu";

// Force dynamic rendering for this API route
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

// GET all menu items
export async function GET() {
  try {
    await connectMongo();
    const menuItems = await Menu.find();
    return NextResponse.json(menuItems, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching menu:", error);
    return NextResponse.json({ error: "Failed to fetch menu" }, { status: 500 });
  }
}

// POST: Add new menu item
export async function POST(request: Request) {
  try {
    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch (parseError: any) {
      console.error("Error parsing request body:", parseError);
      return NextResponse.json({ 
        error: "Invalid JSON in request body" 
      }, { status: 400 });
    }
    
    // Validate required fields
    if (!body.title || !body.description || !body.price) {
      return NextResponse.json({ 
        error: "Title, description, and price are required" 
      }, { status: 400 });
    }
    
    // Connect to MongoDB
    try {
      await connectMongo();
    } catch (connectionError: any) {
      console.error("Connection error:", connectionError);
      return NextResponse.json({ 
        error: "Connection failed. Please check your MongoDB connection." 
      }, { status: 500 });
    }
    
    // Create menu item
    try {
      const newItem = await Menu.create(body);
      return NextResponse.json(newItem, { status: 201 });
    } catch (createError: any) {
      console.error("Error creating menu item:", createError);
      
      // Handle Mongoose validation errors
      if (createError.name === 'ValidationError') {
        const errors = Object.values(createError.errors).map((err: any) => err.message);
        return NextResponse.json({ 
          error: errors.join(', ') 
        }, { status: 400 });
      }
      
      // Handle duplicate key errors
      if (createError.code === 11000) {
        return NextResponse.json({ 
          error: "A menu item with this information already exists" 
        }, { status: 400 });
      }
      
      throw createError; // Re-throw to be caught by outer catch
    }
  } catch (error: any) {
    console.error("Unexpected error in POST /api/menu:", error);
    console.error("Error stack:", error.stack);
    
    return NextResponse.json({ 
      error: error.message || "An unexpected error occurred. Please try again." 
    }, { status: 500 });
  }
}

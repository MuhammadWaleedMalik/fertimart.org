import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import connectDB from "@/lib/db";
import { User } from "@/models/User";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_key_please_change";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@website.com";

    if (decoded.email === ADMIN_EMAIL) {
       return NextResponse.json({ 
        user: { _id: "admin-id", name: "Admin", email: decoded.email, isAdmin: true } 
       }, { status: 200 });
    }

    await connectDB();
    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ user }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
  }
}

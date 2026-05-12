import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import { User } from "@/models/User";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_key_please_change";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ message: "Missing email or password" }, { status: 400 });
    }

    let user;
    let isAdmin = false;

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@website.com";
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin@123456";

    // Check for hardcoded admin
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      user = { _id: "admin-id", name: "Admin", email, isAdmin: true };
      isAdmin = true;
    } else {
      user = await User.findOne({ email });
      if (!user) {
        return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
      }
      isAdmin = user.isAdmin;
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email, isAdmin },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    const response = NextResponse.json(
      { message: "Logged in successfully", user: { name: user.name, email: user.email, isAdmin } },
      { status: 200 }
    );

    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ message: "Error logging in", error: errorMessage }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import { User } from "@/models/User";

export async function POST(request: NextRequest) {
  const secret = process.env.JWT_SECRET;
  const token = request.cookies.get("token")?.value;
  if (!secret || !token) {
    return NextResponse.json({ message: "Sign in to place a demo order." }, { status: 401 });
  }

  let accountId: string;
  try {
    const session = jwt.verify(token, secret);
    if (typeof session === "string" || typeof session.userId !== "string") {
      return NextResponse.json({ message: "Sign in to place a demo order." }, { status: 401 });
    }
    accountId = session.userId;
  } catch {
    return NextResponse.json({ message: "Sign in to place a demo order." }, { status: 401 });
  }

  try {
    const { delivery } = await request.json();
    if (delivery !== "standard" && delivery !== "express") {
      return NextResponse.json({ message: "Choose a delivery option." }, { status: 400 });
    }
    await connectDB();
    if (!await User.exists({ _id: accountId })) {
      return NextResponse.json({ message: "Account record unavailable." }, { status: 403 });
    }
    const order = await mongoose.connection.collection("demoorders").insertOne({
      userId: new mongoose.Types.ObjectId(accountId),
      delivery,
      amount: 0,
      status: "demo",
      createdAt: new Date(),
    });
    return NextResponse.json({ message: "Demo order saved.", orderId: order.insertedId }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Could not save the demo order." }, { status: 500 });
  }
}

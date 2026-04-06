import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { password } = (await request.json()) as { password?: string };

    const expectedPassword = process.env.EGC_ACCESS_PASSWORD;

    if (!expectedPassword || typeof expectedPassword !== "string") {
      console.error("EGC_ACCESS_PASSWORD is not configured");
      return NextResponse.json(
        { success: false, reason: "not_configured" },
        { status: 500 },
      );
    }

    if (password === expectedPassword) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { success: false, reason: "invalid_password" },
      { status: 401 },
    );
  } catch (error) {
    console.error("EGC auth route error", error);
    return NextResponse.json(
      { success: false, reason: "server_error" },
      { status: 500 },
    );
  }
}


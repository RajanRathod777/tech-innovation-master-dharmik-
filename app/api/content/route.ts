import { NextResponse } from "next/server";
import { getContentByType, upsertContent } from "@/lib/content";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  if (!type) {
    return NextResponse.json({ error: "Type is required" }, { status: 400 });
  }

  const content = await getContentByType(type);
  return NextResponse.json(content);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, key, data } = body;

    if (!type || !key) {
      return NextResponse.json(
        { error: "Type and key are required" },
        { status: 400 },
      );
    }

    const success = await upsertContent(type, key, data);
    if (success) {
      return NextResponse.json({ message: "Content updated successfully" });
    }
    return NextResponse.json(
      { error: "Failed to update content" },
      { status: 400 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }
}

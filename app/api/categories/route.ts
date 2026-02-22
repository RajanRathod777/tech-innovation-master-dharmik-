import { NextResponse } from "next/server";
import { getCategories, createCategory } from "@/lib/categories";

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const category = await createCategory(body);
    if (category) {
      return NextResponse.json(category, { status: 201 });
    }
    return NextResponse.json(
      { error: "Failed to create category" },
      { status: 400 },
    );
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

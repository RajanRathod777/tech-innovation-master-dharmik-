import { NextResponse } from "next/server";
import { updateCategory, deleteCategory } from "@/lib/categories";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const body = await request.json();
    const success = await updateCategory(params.id, body);
    if (success) {
      return NextResponse.json({ message: "Category updated successfully" });
    }
    return NextResponse.json(
      { error: "Failed to update category" },
      { status: 400 },
    );
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const success = await deleteCategory(params.id);
    if (success) {
      return NextResponse.json({ message: "Category deleted successfully" });
    }
    return NextResponse.json(
      { error: "Failed to delete category" },
      { status: 400 },
    );
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

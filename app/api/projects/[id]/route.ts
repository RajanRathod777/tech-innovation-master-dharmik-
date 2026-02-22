import { type NextRequest, NextResponse } from "next/server"
import { updateProject, deleteProject } from "@/lib/projects"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const success = await updateProject(params.id, body)

    if (success) {
      return NextResponse.json({ message: "Project updated successfully" })
    } else {
      return NextResponse.json({ error: "Failed to update project" }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const success = await deleteProject(params.id)

    if (success) {
      return NextResponse.json({ message: "Project deleted successfully" })
    } else {
      return NextResponse.json({ error: "Failed to delete project" }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 })
  }
}

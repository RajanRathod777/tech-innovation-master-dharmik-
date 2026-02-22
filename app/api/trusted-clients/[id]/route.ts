import { type NextRequest, NextResponse } from "next/server"
import { updateTrustedClient, deleteTrustedClient } from "@/lib/clients"
import { isAuthenticated } from "@/lib/auth"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const success = await updateTrustedClient(params.id, body)

    if (success) {
      return NextResponse.json({ message: "Trusted client updated successfully" })
    } else {
      return NextResponse.json({ error: "Failed to update trusted client" }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Failed to update trusted client" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const success = await deleteTrustedClient(params.id)

    if (success) {
      return NextResponse.json({ message: "Trusted client deleted successfully" })
    } else {
      return NextResponse.json({ error: "Failed to delete trusted client" }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete trusted client" }, { status: 500 })
  }
}

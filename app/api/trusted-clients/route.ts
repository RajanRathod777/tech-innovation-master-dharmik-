import { type NextRequest, NextResponse } from "next/server"
import { getTrustedClients, createTrustedClient } from "@/lib/clients"
import { isAuthenticated } from "@/lib/auth"

export async function GET() {
  try {
    const clients = await getTrustedClients()
    return NextResponse.json(clients)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch trusted clients" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const client = await createTrustedClient(body)

    if (client) {
      return NextResponse.json(client, { status: 201 })
    } else {
      return NextResponse.json({ error: "Failed to create trusted client" }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Failed to create trusted client" }, { status: 500 })
  }
}

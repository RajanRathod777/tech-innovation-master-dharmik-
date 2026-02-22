import { NextResponse } from "next/server";
import { getServices, createService } from "@/lib/services";

export async function GET() {
  const services = await getServices();
  return NextResponse.json(services);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const service = await createService(body);
    if (service) {
      return NextResponse.json(service, { status: 201 });
    }
    return NextResponse.json(
      { error: "Failed to create service" },
      { status: 400 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }
}

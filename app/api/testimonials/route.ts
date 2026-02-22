import { NextResponse } from "next/server";
import { getTestimonials, createTestimonial } from "@/lib/testimonials";

export async function GET() {
  const testimonials = await getTestimonials();
  return NextResponse.json(testimonials);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const testimonial = await createTestimonial(body);
    if (testimonial) {
      return NextResponse.json(testimonial, { status: 201 });
    }
    return NextResponse.json(
      { error: "Failed to create testimonial" },
      { status: 400 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }
}

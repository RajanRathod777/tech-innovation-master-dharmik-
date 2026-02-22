import clientPromise from "./mongodb";
import { ObjectId } from "mongodb";

export interface Testimonial {
  _id?: ObjectId | string;
  name: string;
  position: string;
  company: string;
  text: string;
  rating: number;
  category: string;
  avatar?: string;
  featured?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");
    const testimonials = await db.collection("testimonials").find({}).toArray();

    return testimonials.map((testimonial) => ({
      ...testimonial,
      _id: testimonial._id.toString(),
    })) as Testimonial[];
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return [];
  }
}

export async function createTestimonial(
  testimonial: Omit<Testimonial, "_id" | "createdAt" | "updatedAt">,
): Promise<Testimonial | null> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");

    const newTestimonial = {
      ...testimonial,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db
      .collection("testimonials")
      .insertOne(newTestimonial);

    if (result.insertedId) {
      return {
        ...newTestimonial,
        _id: result.insertedId.toString(),
      } as Testimonial;
    }

    return null;
  } catch (error) {
    console.error("Error creating testimonial:", error);
    return null;
  }
}

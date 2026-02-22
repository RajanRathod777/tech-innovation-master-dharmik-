import clientPromise from "./mongodb";
import { ObjectId } from "mongodb";

export interface Service {
  _id?: ObjectId | string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  duration: string;
  level: string;
  color: string;
  highlighted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export async function getServices(): Promise<Service[]> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");
    const services = await db.collection("services").find({}).toArray();

    return services.map((service) => ({
      ...service,
      _id: service._id.toString(),
    })) as Service[];
  } catch (error) {
    console.error("Error fetching services:", error);
    return [];
  }
}

export async function createService(
  service: Omit<Service, "_id" | "createdAt" | "updatedAt">,
): Promise<Service | null> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");

    const newService = {
      ...service,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("services").insertOne(newService);

    if (result.insertedId) {
      return {
        ...newService,
        _id: result.insertedId.toString(),
      } as Service;
    }

    return null;
  } catch (error) {
    console.error("Error creating service:", error);
    return null;
  }
}

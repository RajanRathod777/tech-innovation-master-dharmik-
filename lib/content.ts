import clientPromise from "./mongodb";
import { ObjectId } from "mongodb";

export interface GeneralContent {
  _id?: ObjectId | string;
  type: "statistic" | "core-value" | "office-location" | "why-choose-us";
  key: string;
  data: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export async function getContentByType(
  type: string,
): Promise<GeneralContent[]> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");
    const contents = await db.collection("content").find({ type }).toArray();

    return contents.map((c) => ({
      ...c,
      _id: c._id.toString(),
    })) as GeneralContent[];
  } catch (error) {
    console.error("Error fetching content:", error);
    return [];
  }
}

export async function upsertContent(
  type: string,
  key: string,
  data: any,
): Promise<boolean> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");

    await db.collection("content").updateOne(
      { type, key },
      {
        $set: {
          data,
          updatedAt: new Date(),
        },
        $setOnInsert: {
          createdAt: new Date(),
        },
      },
      { upsert: true },
    );

    return true;
  } catch (error) {
    console.error("Error upserting content:", error);
    return false;
  }
}

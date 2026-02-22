import clientPromise from "./mongodb";
import { ObjectId } from "mongodb";

export interface Category {
  _id?: ObjectId | string;
  value: string;
  label: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export async function getCategories(): Promise<Category[]> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");
    const categories = await db
      .collection("categories")
      .find({})
      .sort({ label: 1 })
      .toArray();

    return categories.map((category) => ({
      ...category,
      _id: category._id.toString(),
    })) as Category[];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function createCategory(
  category: Omit<Category, "_id" | "createdAt" | "updatedAt">,
): Promise<Category | null> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");

    const newCategory = {
      ...category,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("categories").insertOne(newCategory);

    if (result.insertedId) {
      return {
        ...newCategory,
        _id: result.insertedId.toString(),
      } as Category;
    }

    return null;
  } catch (error) {
    console.error("Error creating category:", error);
    return null;
  }
}

export async function updateCategory(
  id: string,
  category: Partial<Category>,
): Promise<boolean> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");

    const result = await db.collection("categories").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...category,
          updatedAt: new Date(),
        },
      },
    );

    return result.modifiedCount > 0;
  } catch (error) {
    console.error("Error updating category:", error);
    return false;
  }
}

export async function deleteCategory(id: string): Promise<boolean> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");

    const result = await db
      .collection("categories")
      .deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  } catch (error) {
    console.error("Error deleting category:", error);
    return false;
  }
}

import clientPromise from "./mongodb";
import { ObjectId } from "mongodb";

export interface Project {
  _id?: string | ObjectId;
  title: string;
  description: string;
  category: string;
  technologies?: string[];
  featured?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export async function getProjects(): Promise<Project[]> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");
    const projects = await db
      .collection("projects")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return projects.map((project) => ({
      ...project,
      _id: project._id.toString(),
    })) as Project[];
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

export async function createProject(
  project: Omit<Project, "_id" | "createdAt" | "updatedAt">,
): Promise<Project | null> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");

    const newProject = {
      ...project,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("projects").insertOne(newProject);

    if (result.insertedId) {
      return {
        ...newProject,
        _id: result.insertedId.toString(),
      } as Project;
    }

    return null;
  } catch (error) {
    console.error("Error creating project:", error);
    return null;
  }
}

export async function updateProject(
  id: string,
  project: Partial<Project>,
): Promise<boolean> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");

    const result = await db.collection("projects").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...project,
          updatedAt: new Date(),
        },
      },
    );

    return result.modifiedCount > 0;
  } catch (error) {
    console.error("Error updating project:", error);
    return false;
  }
}

export async function deleteProject(id: string): Promise<boolean> {
  try {
    const client = await clientPromise;
    const db = client.db("techinnovation");

    const result = await db
      .collection("projects")
      .deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  } catch (error) {
    console.error("Error deleting project:", error);
    return false;
  }
}

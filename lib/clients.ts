import clientPromise from "./mongodb"
import { ObjectId } from "mongodb"

export interface TrustedClient {
  _id?: ObjectId
  name: string
  logo?: string
  industry: string
  description: string
  website?: string
  featured?: boolean
  createdAt?: Date
  updatedAt?: Date
}

export async function getTrustedClients(): Promise<TrustedClient[]> {
  try {
    const client = await clientPromise
    const db = client.db("techinnovation")
    const clients = await db.collection("trusted_clients").find({}).sort({ createdAt: -1 }).toArray()

    return clients.map((client) => ({
      ...client,
      _id: client._id.toString(),
    })) as TrustedClient[]
  } catch (error) {
    console.error("Error fetching trusted clients:", error)
    return []
  }
}

export async function createTrustedClient(
  client: Omit<TrustedClient, "_id" | "createdAt" | "updatedAt">,
): Promise<TrustedClient | null> {
  try {
    const clientConnection = await clientPromise
    const db = clientConnection.db("techinnovation")

    const newClient = {
      ...client,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("trusted_clients").insertOne(newClient)

    if (result.insertedId) {
      return {
        ...newClient,
        _id: result.insertedId.toString(),
      } as TrustedClient
    }

    return null
  } catch (error) {
    console.error("Error creating trusted client:", error)
    return null
  }
}

export async function updateTrustedClient(id: string, client: Partial<TrustedClient>): Promise<boolean> {
  try {
    const clientConnection = await clientPromise
    const db = clientConnection.db("techinnovation")

    const result = await db.collection("trusted_clients").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...client,
          updatedAt: new Date(),
        },
      },
    )

    return result.modifiedCount > 0
  } catch (error) {
    console.error("Error updating trusted client:", error)
    return false
  }
}

export async function deleteTrustedClient(id: string): Promise<boolean> {
  try {
    const clientConnection = await clientPromise
    const db = clientConnection.db("techinnovation")

    const result = await db.collection("trusted_clients").deleteOne({ _id: new ObjectId(id) })
    return result.deletedCount > 0
  } catch (error) {
    console.error("Error deleting trusted client:", error)
    return false
  }
}

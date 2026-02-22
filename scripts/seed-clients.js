const { MongoClient } = require("mongodb")
require("dotenv").config()

const clients = [
  {
    name: "Sankalchand Patel University",
    industry: "Education",
    description: "Premier educational institution focused on technical excellence and innovation.",
    website: "",
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Patel Invitation",
    industry: "Design & Printing",
    description: "Creative design and printing services for special occasions and corporate events.",
    website: "",
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Shraddha Industries",
    industry: "Manufacturing",
    description: "CNC pipe work operations and industrial manufacturing solutions.",
    website: "",
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "SafeTouch Finland",
    industry: "Healthcare Products",
    description: "Premium disinfectant products with Scandinavian minimalist design approach.",
    website: "",
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

async function seedClients() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017"
  const client = new MongoClient(uri)

  try {
    await client.connect()
    console.log("Connected to MongoDB")

    const db = client.db("techinnovation")
    const collection = db.collection("trusted_clients")

    // Clear existing clients
    await collection.deleteMany({})
    console.log("Cleared existing clients")

    // Insert new clients
    const result = await collection.insertMany(clients)
    console.log(`Inserted ${result.insertedCount} clients`)

    console.log("Clients seeded successfully!")
  } catch (error) {
    console.error("Error seeding clients:", error)
  } finally {
    await client.close()
  }
}

seedClients()

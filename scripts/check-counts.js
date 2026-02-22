const { MongoClient } = require("mongodb");
require("dotenv").config();

async function checkCounts() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Error: MONGODB_URI is not defined in .env");
    process.exit(1);
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db("techinnovation");

    const collections = [
      "services",
      "testimonials",
      "content",
      "trusted_clients",
      "projects",
      "categories",
    ];

    console.log("Collection Counts:");
    for (const collName of collections) {
      const count = await db.collection(collName).countDocuments();
      console.log(`${collName}: ${count}`);
    }

    // Also check types for content
    const contentTypes = await db.collection("content").distinct("type");
    console.log("\nContent Types:");
    for (const type of contentTypes) {
      const count = await db.collection("content").countDocuments({ type });
      console.log(`${type}: ${count}`);
    }
  } catch (error) {
    console.error("Error checking counts:", error);
  } finally {
    await client.close();
    process.exit(0);
  }
}

checkCounts();

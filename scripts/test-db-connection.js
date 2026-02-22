const { MongoClient } = require("mongodb");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../.env") });

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("MONGODB_URI is not defined in .env");
  process.exit(1);
}

console.log("Testing connection to:", uri.split("@")[1]); // Log host part only for safety

async function run() {
  const client = new MongoClient(uri, {
    connectTimeoutMS: 5000,
    serverSelectionTimeoutMS: 5000,
  });

  try {
    console.log("Connecting...");
    await client.connect();
    console.log("Connected successfully!");

    const db = client.db("techinnovation");
    const collections = await db.listCollections().toArray();
    console.log(
      "Collections:",
      collections.map((c) => c.name),
    );
  } catch (err) {
    console.error("Connection failed:");
    console.error(err);
  } finally {
    await client.close();
  }
}

run();

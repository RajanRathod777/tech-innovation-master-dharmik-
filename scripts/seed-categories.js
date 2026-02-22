const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("Error: MONGODB_URI is not defined in .env");
  process.exit(1);
}

const initialCategories = [
  { value: "mobile", label: "Mobile App" },
  { value: "real-estate", label: "Real Estate" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "erp", label: "ERP System" },
  { value: "website", label: "Website" },
  { value: "health", label: "Healthcare" },
  { value: "design", label: "Design" },
  { value: "development", label: "Development" },
];

async function seed() {
  const client = new MongoClient(uri);
  try {
    console.log("Connecting to MongoDB...");
    await client.connect();
    const db = client.db("techinnovation");

    // Check if categories already exist
    const count = await db.collection("categories").countDocuments();
    if (count === 0) {
      console.log("Seeding initial categories...");
      const now = new Date();
      const categoriesWithDates = initialCategories.map((cat) => ({
        ...cat,
        createdAt: now,
        updatedAt: now,
      }));
      await db.collection("categories").insertMany(categoriesWithDates);
      console.log("Categories seeded successfully!");
    } else {
      console.log("Categories already exist, skipping seed.");
    }
  } catch (error) {
    console.error("\n❌ MongoDB Connection Error!");
    console.error("Error Code:", error.code);
    console.error("Error Name:", error.name);
    console.error("Message:", error.message);

    if (error.message.includes("ECONNRESET")) {
      console.log(
        "\n[DIAGNOSIS] Connection was closed by the server. This is HIGHLY LIKELY an IP Whitelist issue.",
      );
    }

    console.log(
      "\n[ACTION REQUIRED] Check your MongoDB Atlas Network Access:",
      "\n1. Go to https://cloud.mongodb.com/",
      "\n2. Network Access -> Add IP Address -> Add Current IP Address -> Confirm",
      "\n3. Ensure port 27017 is not blocked by your local or network firewall.",
    );
  } finally {
    await client.close();
    process.exit(0);
  }
}

seed();

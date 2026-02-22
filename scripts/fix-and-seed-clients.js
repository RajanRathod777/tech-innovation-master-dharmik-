const { MongoClient } = require("mongodb");
require("dotenv").config();

async function bulkSeedClients() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Error: MONGODB_URI is not defined in .env");
    process.exit(1);
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("Connected to MongoDB");
    const db = client.db("techinnovation");

    // 1. Fix content types (Rename core-value to why-choose-us)
    const contentColl = db.collection("content");
    const result = await contentColl.updateMany(
      { type: "core-value" },
      { $set: { type: "why-choose-us" } },
    );
    console.log(
      `Updated ${result.modifiedCount} content items from 'core-value' to 'why-choose-us'`,
    );

    // 2. Bulk Trusted Clients (15-20)
    const clientsColl = db.collection("trusted_clients");
    const newClients = [
      {
        name: "Sankalchand Patel University",
        industry: "Education",
        description:
          "Premier educational institution focused on technical excellence.",
        featured: true,
      },
      {
        name: "GLS University",
        industry: "Education",
        description:
          "Leading university for management and technology studies.",
        featured: true,
      },
      {
        name: "LJ University",
        industry: "Education",
        description:
          "Renowned institution for engineering and professional courses.",
        featured: true,
      },
      {
        name: "Marwadi University",
        industry: "Education",
        description:
          "Top-tier university known for innovation and global exposure.",
        featured: true,
      },
      {
        name: "Kameshwar College",
        industry: "Education",
        description: "Dedicated to providing quality undergraduate education.",
        featured: true,
      },
      {
        name: "First Cry",
        industry: "E-commerce",
        description: "Asia's largest online store for baby and kids products.",
        featured: true,
      },
      {
        name: "SafeTouch Finland",
        industry: "Healthcare",
        description: "Scandinavian hygiene and disinfectant brand.",
        featured: true,
      },
      {
        name: "MJ Infra",
        industry: "Real Estate",
        description: "Major infrastructure and real estate development group.",
        featured: true,
      },
      {
        name: "Goyal Group",
        industry: "Diversified",
        description:
          "Leading business house with multiple vertical operations.",
        featured: true,
      },
      {
        name: "Rebel Rides",
        industry: "Automotive",
        description: "Premium bike rental and customization service.",
        featured: true,
      },
      {
        name: "Vedic Aromas",
        industry: "Aromatherapy",
        description: "Natural fragrance and essential oils brand.",
        featured: true,
      },
      {
        name: "CleanZone Dubai",
        industry: "Service",
        description: "Leading sanitation and cleaning service provider in UAE.",
        featured: true,
      },
      {
        name: "Shreeji Enterprise",
        industry: "Manufacturing",
        description: "Industrial equipment and parts manufacturing.",
        featured: false,
      },
      {
        name: "Zenith Solutions",
        industry: "Tech Consulting",
        description: "Global IT consulting and software services.",
        featured: true,
      },
      {
        name: "Organic Earth",
        industry: "FMCG",
        description: "Organic food and sustainable living products.",
        featured: false,
      },
      {
        name: "BlueWave Logistics",
        industry: "Logistics",
        description: "International shipping and supply chain experts.",
        featured: true,
      },
      {
        name: "BuildStrong",
        industry: "Construction",
        description: "High-quality construction materials and services.",
        featured: true,
      },
      {
        name: "AquaPure",
        industry: "Utility",
        description: "Innovative water purification and management systems.",
        featured: false,
      },
    ].map((c) => ({ ...c, createdAt: new Date(), updatedAt: new Date() }));

    // Clear and insert fresh to avoid confusion
    await clientsColl.deleteMany({});
    await clientsColl.insertMany(newClients);
    console.log(`Inserted ${newClients.length} trusted clients`);

    console.log("Bulk client seeding and content fix completed!");
  } catch (error) {
    console.error("Error during bulk seed:", error);
  } finally {
    await client.close();
    process.exit(0);
  }
}

bulkSeedClients();

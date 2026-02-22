const { MongoClient } = require("mongodb");
require("dotenv").config();

async function addCustomData() {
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

    // 1. Add a new Service
    const servicesColl = db.collection("services");
    const newService = {
      title: "Cloud Migration",
      description:
        "Seamlessly move your infrastructure to the cloud with our expert migration services.",
      icon: "Globe",
      features: [
        "Infrastructure analysis",
        "Zero-downtime migration",
        "Cloud-native optimization",
        "Security hardening",
      ],
      duration: "4-8 weeks",
      level: "Cloud Expert",
      color: "from-blue-600 to-indigo-600",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await servicesColl.insertOne(newService);
    console.log("Added new service: Cloud Migration");

    // 2. Add a new Project
    const projectsColl = db.collection("projects");
    const newProject = {
      title: "SkyNet Logistics Platform",
      description:
        "A large-scale logistics and supply chain management platform built on Azure.",
      category: "enterprise",
      technologies: ["React", "Node.js", "Azure", "CosmosDB"],
      featured: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await projectsColl.insertOne(newProject);
    console.log("Added new project: SkyNet Logistics Platform");

    // 3. Add a new Testimonial
    const testimonialsColl = db.collection("testimonials");
    const newTestimonial = {
      name: "John Doe",
      position: "CTO",
      company: "Future Scale Inc.",
      text: "Tech Innovation delivered our project ahead of schedule and with incredible attention to detail. Their cloud expertise is second to none.",
      rating: 5,
      category: "client",
      avatar: "JD",
      featured: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await testimonialsColl.insertOne(newTestimonial);
    console.log("Added new testimonial from John Doe");

    // 4. Add a new Trusted Client
    const clientsColl = db.collection("trusted_clients");
    const newClient = {
      name: "Future Scale Inc.",
      industry: "Technology",
      description:
        "A fast-growing tech startup focused on AI-driven logistics.",
      website: "https://futurescale.io",
      featured: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await clientsColl.insertOne(newClient);
    console.log("Added new client: Future Scale Inc.");

    // 5. Add a new "Fun" Statistic
    const contentColl = db.collection("content");
    const funnelStat = {
      type: "statistic",
      key: "coffee-consumed",
      data: {
        label: "Coffee Consumed",
        value: "5k+",
        icon: "☕",
        color: "from-amber-600 to-orange-700",
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await contentColl.insertOne(funnelStat);
    console.log("Added new statistic: Coffee Consumed");

    console.log("Successfully added custom data!");
  } catch (error) {
    console.error("Error adding custom data:", error);
  } finally {
    await client.close();
    process.exit(0);
  }
}

addCustomData();

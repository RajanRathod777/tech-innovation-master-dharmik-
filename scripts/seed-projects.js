const { MongoClient } = require("mongodb")
require("dotenv").config()

const projects = [
  {
    title: "Sarthi App Design With Development",
    description:
      "A complete ride-hailing solution designed for both corporate and public use with advanced booking and tracking features.",
    category: "mobile",
    technologies: ["React Native", "Node.js", "MongoDB", "Socket.io"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "Real Estate Application",
    description:
      "A smart property management app designed for buyers, sellers, and agents with advanced search and listing features.",
    category: "real-estate",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "First Cry",
    description: "A premium e-commerce platform offering branded kids' clothing with seamless shopping experience.",
    category: "ecommerce",
    technologies: ["React", "Express.js", "MongoDB", "Stripe"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "Shraddha Industries Management System",
    description:
      "A customized ERP solution for managing CNC pipe work operations with inventory and production tracking.",
    category: "erp",
    technologies: ["Angular", "Spring Boot", "MySQL", "Docker"],
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "HYGIENE WEBSITE DESIGN + DEVELOPMENT",
    description: "Professional WordPress website for hygiene products with modern design and e-commerce functionality.",
    category: "website",
    technologies: ["WordPress", "PHP", "MySQL", "WooCommerce"],
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "SafeTouch – Finland Disinfectant Store",
    description: "E-commerce UI Design + Branding. Worked on Scandinavian minimalist design + product landing page.",
    category: "ecommerce",
    technologies: ["Figma", "Adobe XD", "Shopify"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "CleanZone – Dubai, UAE",
    description:
      "Deep-cleaning and sanitation service. Full Website + Booking System with WhatsApp integration for instant support.",
    category: "website",
    technologies: ["WordPress", "Elementor", "WooCommerce", "WhatsApp API"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

async function seedProjects() {
  const uri = process.env.MONGODB_URI
  const client = new MongoClient(uri)

  try {
    await client.connect()
    console.log("Connected to MongoDB")

    const db = client.db("techinnovation")
    const collection = db.collection("projects")

    // Clear existing projects
    await collection.deleteMany({})
    console.log("Cleared existing projects")

    // Insert new projects
    const result = await collection.insertMany(projects)
    console.log(`Inserted ${result.insertedCount} projects`)

    console.log("Projects seeded successfully!")
  } catch (error) {
    console.error("Error seeding projects:", error)
  } finally {
    await client.close()
  }
}

seedProjects()

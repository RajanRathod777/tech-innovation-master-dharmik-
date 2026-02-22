const { MongoClient } = require("mongodb");
require("dotenv").config();

async function bulkSeed() {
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

    // 1. Bulk Categories (10-15 new ones)
    const categoriesColl = db.collection("categories");
    const newCategories = [
      { value: "fintech", label: "FinTech" },
      { value: "healthcare", label: "Healthcare" },
      { value: "education", label: "EdTech" },
      { value: "ai-ml", label: "AI & ML" },
      { value: "blockchain", label: "Blockchain" },
      { value: "iot", label: "IoT Solutions" },
      { value: "saas", label: "SaaS Products" },
      { value: "cybersecurity", label: "Cybersecurity" },
      { value: "cloud", label: "Cloud Services" },
      { value: "gaming", label: "Gaming" },
      { value: "travel", label: "Travel & Hospitality" },
      { value: "retail", label: "Retail & POS" },
      { value: "automotive", label: "Automotive" },
      { value: "energy", label: "Green Energy" },
      { value: "media", label: "Media & Entertainment" },
    ].map((c) => ({ ...c, createdAt: new Date(), updatedAt: new Date() }));

    // Using updateOne with upsert to avoid duplicates if run multiple times
    for (const cat of newCategories) {
      await categoriesColl.updateOne(
        { value: cat.value },
        { $set: cat },
        { upsert: true },
      );
    }
    console.log("Categories seeded/updated");

    // 2. Bulk Testimonials (15-20 new ones)
    const testimonialsColl = db.collection("testimonials");
    const newTestimonials = [
      {
        name: "Sarah Jenkins",
        position: "CEO",
        company: "RetailFlow",
        text: "The team at Tech Innovation transformed our legacy POS into a modern, lightning-fast system.",
        rating: 5,
        category: "retail",
        avatar: "SJ",
        featured: true,
      },
      {
        name: "Michael Chen",
        position: "Product Manager",
        company: "BioHealth",
        text: "Exceptional attention to detail in our telemedicine app. Highly recommend for healthcare projects.",
        rating: 5,
        category: "healthcare",
        avatar: "MC",
        featured: true,
      },
      {
        name: "Emily Watson",
        position: "Founder",
        company: "EduNext",
        text: "Their EdTech solutions helped us scale to 100k students in just six months.",
        rating: 5,
        category: "education",
        avatar: "EW",
        featured: true,
      },
      {
        name: "David Miller",
        position: "CTO",
        company: "DefiPrime",
        text: "Deep technical knowledge in blockchain. They delivered a secure and efficient smart contract suite.",
        rating: 5,
        category: "blockchain",
        avatar: "DM",
        featured: true,
      },
      {
        name: "Jessica Alba",
        position: "Marketing Director",
        company: "GlowUp",
        text: "The creative design work for our brand refresh was world-class.",
        rating: 5,
        category: "design",
        avatar: "JA",
        featured: true,
      },
      {
        name: "Robert Downey",
        position: "Director",
        company: "IronTech",
        text: "Innovative AI solutions that gave us a real competitive edge. Brilliant engineers.",
        rating: 5,
        category: "ai",
        avatar: "RD",
        featured: true,
      },
      {
        name: "Chris Evans",
        position: "Lead Developer",
        company: "CapShield",
        text: "Security-first approach that we really appreciated. Solid code and great communication.",
        rating: 5,
        category: "cybersecurity",
        avatar: "CE",
        featured: true,
      },
      {
        name: "Scarlett Johansson",
        position: "COO",
        company: "BlackWidow Ops",
        text: "Efficient project management and timely delivery. A pleasure to work with.",
        rating: 5,
        category: "logistics",
        avatar: "SK",
        featured: true,
      },
      {
        name: "Mark Ruffalo",
        position: "Research Scientist",
        company: "GammaLab",
        text: "Expertise in big data analysis helped us uncover insights we never knew existed.",
        rating: 5,
        category: "data",
        avatar: "MR",
        featured: true,
      },
      {
        name: "Tom Holland",
        position: "Founder",
        company: "WebSlingers",
        text: "Fast, responsive web apps that our users love. Tech Innovation is our go-to partner.",
        rating: 5,
        category: "web",
        avatar: "TH",
        featured: true,
      },
      {
        name: "Zendaya",
        position: "Creative Lead",
        company: "Euphoria",
        text: "Stunning UI/UX work. They really know how to make a product feel premium.",
        rating: 5,
        category: "design",
        avatar: "ZE",
        featured: true,
      },
      {
        name: "Benedict Cumberbatch",
        position: "CTO",
        company: "StrangeLogic",
        text: "Handled our complex cloud migration with zero downtime. Truely impressive.",
        rating: 5,
        category: "cloud",
        avatar: "BC",
        featured: true,
      },
      {
        name: "Elizabeth Olsen",
        position: "CEO",
        company: "WandaSoft",
        text: "Magical results! Our app's performance improved by 200% after their optimization.",
        rating: 5,
        category: "web",
        avatar: "EO",
        featured: true,
      },
      {
        name: "Idris Elba",
        position: "Founder",
        company: "Heimdall Vision",
        text: "They see everything. Their QA process is incredibly thorough.",
        rating: 5,
        category: "software",
        avatar: "IE",
        featured: true,
      },
      {
        name: "Tom Hiddleston",
        position: "Lead Designer",
        company: "LokiUI",
        text: "Their designs are so good it's almost mischievous. Great aesthetic sense.",
        rating: 5,
        category: "design",
        avatar: "TH",
        featured: true,
      },
    ].map((t) => ({ ...t, createdAt: new Date(), updatedAt: new Date() }));

    await testimonialsColl.insertMany(newTestimonials);
    console.log("Added 15 new testimonials");

    // 3. Bulk Projects (15-20 new ones)
    const projectsColl = db.collection("projects");
    const newProjects = [
      {
        title: "Defi Wallet X",
        description:
          "Mobile-first cryptocurrency wallet with multi-chain support.",
        category: "blockchain",
        technologies: ["React Native", "Ethers.js", "Solidity"],
        featured: true,
      },
      {
        title: "MedTrack Pro",
        description: "Comprehensive patient management system for hospitals.",
        category: "healthcare",
        technologies: ["Next.js", "Node.js", "PostgreSQL"],
        featured: true,
      },
      {
        title: "ShopSphere AI",
        description:
          "E-commerce platform with AI-driven product recommendations.",
        category: "ecommerce",
        technologies: ["Shopify", "Python", "TensorFlow"],
        featured: true,
      },
      {
        title: "SecureSafe Vault",
        description:
          "Zero-knowledge encryption platform for sensitive document storage.",
        category: "cybersecurity",
        technologies: ["Rust", "Wasm", "React"],
        featured: true,
      },
      {
        title: "AutoVision Dashboard",
        description: "Real-time analytics dashboard for connected vehicles.",
        category: "automotive",
        technologies: ["MQTT", "InfluxDB", "Grafana"],
        featured: true,
      },
      {
        title: "GreenGrid Monitor",
        description:
          "Smart grid monitoring platform for renewable energy providers.",
        category: "energy",
        technologies: ["Go", "React", "TimescaleDB"],
        featured: true,
      },
      {
        title: "StreamQuest App",
        description:
          "Next-gen video streaming platform with interactive features.",
        category: "media",
        technologies: ["WebRTC", "FFmpeg", "Node.js"],
        featured: true,
      },
      {
        title: "LearnLink LMS",
        description:
          "Scalable learning management system for corporate training.",
        category: "education",
        technologies: ["Moodle", "PHP", "MariaDB"],
        featured: true,
      },
      {
        title: "FinFlow ERP",
        description:
          "Comprehensive financial planning and ERP solution for startups.",
        category: "fintech",
        technologies: ["C#", ".NET Core", "SQL Server"],
        featured: true,
      },
      {
        title: "TravelTide Portal",
        description:
          "Online booking portal with real-time flight and hotel integration.",
        category: "travel",
        technologies: ["Amadeus API", "React", "Node.js"],
        featured: true,
      },
      {
        title: "GameOn Engine",
        description:
          "High-performance game backend engine for multiplayer titles.",
        category: "gaming",
        technologies: ["C++", "gRPC", "Redis"],
        featured: true,
      },
      {
        title: "PixelPerfect CMS",
        description: "Headless CMS designed for high-traffic media sites.",
        category: "saas",
        technologies: ["Strapi", "Next.js", "AWS"],
        featured: true,
      },
      {
        title: "SenseCity IoT",
        description:
          "Smart city sensor network for air quality and traffic monitoring.",
        category: "iot",
        technologies: ["Arduino", "LoRaWAN", "Python"],
        featured: true,
      },
      {
        title: "CloudCommander",
        description: "Multi-cloud management platform for automated scaling.",
        category: "cloud",
        technologies: ["Terraform", "Kubernetes", "Vue.js"],
        featured: true,
      },
      {
        title: "StyleStation App",
        description: "Virtual try-on app for fashion retailers using AR.",
        category: "retail",
        technologies: ["Unity", "ARCore", "React Native"],
        featured: true,
      },
    ].map((p) => ({ ...p, createdAt: new Date(), updatedAt: new Date() }));

    await projectsColl.insertMany(newProjects);
    console.log("Added 15 new projects");

    console.log("Bulk seeding completed successfully!");
  } catch (error) {
    console.error("Error bulk seeding data:", error);
  } finally {
    await client.close();
    process.exit(0);
  }
}

bulkSeed();

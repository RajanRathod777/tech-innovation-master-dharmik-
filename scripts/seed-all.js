const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("Error: MONGODB_URI is not defined in .env");
  process.exit(1);
}

const services = [
  {
    title: "Internship Program",
    description:
      "Comprehensive online internship programs designed to bridge the gap between academic learning and industry requirements.",
    icon: "GraduationCap",
    features: [
      "Online training sessions",
      "Real-world project experience",
      "Industry mentorship",
      "Certificate upon completion",
      "Job placement assistance",
    ],
    duration: "3-6 months",
    level: "🌟 HIGHLIGHTED",
    color: "from-emerald-500 to-teal-500",
    highlighted: true,
  },
  {
    title: "Web Design",
    description:
      "Beautiful, responsive web designs that captivate your audience and drive conversions.",
    icon: "Globe",
    features: [
      "Responsive design for all devices",
      "Modern UI/UX principles",
      "Cross-browser compatibility",
      "SEO-friendly structure",
      "Fast loading optimization",
      "Custom web applications",
      "E-commerce solutions",
    ],
    duration: "2-4 weeks",
    level: "Professional",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Graphic Design",
    description:
      "Creative graphic design solutions for all your branding and marketing needs.",
    icon: "Palette",
    features: [
      "Logo and brand identity design",
      "Marketing material design",
      "Social media graphics",
      "Print design solutions",
      "Brand guidelines development",
    ],
    duration: "1-3 weeks",
    level: "Creative",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Web Development",
    description:
      "Custom web development with modern technologies and best practices.",
    icon: "Code",
    features: [
      "Custom web applications",
      "E-commerce solutions",
      "Content management systems",
      "API development and integration",
      "Database design and optimization",
    ],
    duration: "4-12 weeks",
    level: "Enterprise Grade",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "App Development",
    description:
      "Native and cross-platform mobile applications for iOS and Android platforms.",
    icon: "Globe",
    features: [
      "Native iOS and Android apps",
      "Cross-platform development",
      "App Store optimization",
      "Push notifications",
      "In-app purchases integration",
    ],
    duration: "6-16 weeks",
    level: "Mobile Expert",
    color: "from-orange-500 to-red-500",
  },
  {
    title: "SEO",
    description:
      "Search engine optimization to improve your online visibility and organic traffic.",
    icon: "TrendingUp",
    features: [
      "Keyword research and analysis",
      "On-page SEO optimization",
      "Technical SEO audits",
      "Link building strategies",
      "Performance tracking and reporting",
    ],
    duration: "Ongoing",
    level: "Results Driven",
    color: "from-indigo-500 to-purple-500",
  },
  {
    title: "Digital Marketing",
    description:
      "Comprehensive digital marketing strategies to grow your business online.",
    icon: "TrendingUp",
    features: [
      "Social media marketing",
      "Pay-per-click (PPC) advertising",
      "Content marketing strategy",
      "Email marketing campaigns",
      "Analytics and reporting",
    ],
    duration: "Ongoing",
    level: "Growth Focused",
    color: "from-pink-500 to-rose-500",
  },
];

const testimonials = [
  {
    name: "Dr. Priya Shah",
    position: "Head of IT Department",
    company: "Sankalchand Patel University",
    text: "The internship program designed by Tech Innovation has been outstanding. Our students gained practical industry experience, and the curriculum was perfectly aligned with current market demands.",
    rating: 5,
    category: "education",
    avatar: "PS",
    featured: true,
  },
  {
    name: "Amit Kumar",
    position: "Business Owner",
    company: "Patel Invitation",
    text: "Their digital marketing strategies significantly improved our online presence. We saw a 300% increase in online inquiries within just 3 months. The team is professional and delivers results.",
    rating: 5,
    category: "client",
    avatar: "AK",
    featured: true,
  },
  {
    name: "Marketing Team",
    position: "Marketing Team",
    company: "First Cry",
    text: "Working with Tech Innovation was smooth and efficient. Their design and development team perfectly captured our brand's vision. The delivery was on time, and the quality exceeded expectations.",
    rating: 5,
    category: "client",
    avatar: "FC",
    featured: true,
  },
  {
    name: "Brand Owner",
    position: "Founder",
    company: "Vedic Aromas",
    text: "Tech Innovation Pvt Ltd exceeded my expectations with their exceptional logo design and packaging design services. The team demonstrated a deep understanding of my vision, delivering outstanding work that perfectly captured the essence of my brand.",
    rating: 5,
    category: "client",
    avatar: "VA",
    featured: true,
  },
];

const content = [
  {
    type: "statistic",
    key: "years",
    data: {
      label: "Years",
      value: "4+",
      icon: "🏆",
      color: "from-yellow-500 to-orange-500",
    },
  },
  {
    type: "statistic",
    key: "industries",
    data: {
      label: "Industries",
      value: "10+",
      icon: "🏭",
      color: "from-blue-500 to-cyan-500",
    },
  },
  {
    type: "statistic",
    key: "clients",
    data: {
      label: "Clients",
      value: "370+",
      icon: "👥",
      color: "from-green-500 to-emerald-500",
    },
  },
  {
    type: "statistic",
    key: "projects",
    data: {
      label: "Projects",
      value: "300+",
      icon: "📊",
      color: "from-purple-500 to-pink-500",
    },
  },
  {
    type: "statistic",
    key: "running-projects",
    data: {
      label: "Running Projects",
      value: "7+",
      icon: "⚡",
      color: "from-red-500 to-rose-500",
    },
  },
  {
    type: "core-value",
    key: "customers",
    data: {
      icon: "🌍",
      title: "Customers",
      description:
        "We are located in Dubai and India also. Of course, we expand our service to clients from all around the world.",
      color: "from-green-500 to-emerald-500",
    },
  },
  {
    type: "core-value",
    key: "people",
    data: {
      icon: "👥",
      title: "People",
      description:
        "We design responsive websites that adapt to any device, including mobile, tablet and computer.",
      color: "from-blue-500 to-cyan-500",
    },
  },
  {
    type: "core-value",
    key: "quality",
    data: {
      icon: "⭐",
      title: "Quality",
      description:
        "Tech Innovation is a web design agency where quality is produced for our clients.",
      color: "from-purple-500 to-pink-500",
    },
  },
  {
    type: "office-location",
    key: "india",
    data: {
      country: "INDIA",
      address: "Shyamal Cross Road, Ahmedabad",
      phone: "+91 9512639191",
      email: "techinnovationpvtltd@gmail.com",
      image:
        "https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png",
    },
  },
  {
    type: "office-location",
    key: "finland",
    data: {
      country: "FINLAND",
      address: "Vesitorninkatu 9 B 16, 05820 HYVINKAA",
      phone: "+358 41 3657911",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Flag_of_Finland.svg/1200px-Flag_of_Finland.svg.png",
    },
  },
];

async function seed() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    const db = client.db("techinnovation");

    // Seed Services
    await db.collection("services").deleteMany({});
    await db
      .collection("services")
      .insertMany(
        services.map((s) => ({
          ...s,
          createdAt: new Date(),
          updatedAt: new Date(),
        })),
      );
    console.log("Services seeded");

    // Seed Testimonials
    await db.collection("testimonials").deleteMany({});
    await db
      .collection("testimonials")
      .insertMany(
        testimonials.map((t) => ({
          ...t,
          createdAt: new Date(),
          updatedAt: new Date(),
        })),
      );
    console.log("Testimonials seeded");

    // Seed Content
    await db.collection("content").deleteMany({});
    await db
      .collection("content")
      .insertMany(
        content.map((c) => ({
          ...c,
          createdAt: new Date(),
          updatedAt: new Date(),
        })),
      );
    console.log("Content seeded");

    console.log("All data seeded successfully!");
  } catch (error) {
    console.error("Error seeding data:", error);
  } finally {
    await client.close();
    process.exit(0);
  }
}

seed();

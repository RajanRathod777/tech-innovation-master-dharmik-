"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Building,
  GraduationCap,
  Users,
  Award,
  CheckCircle,
  Globe,
} from "lucide-react";
import type { TrustedClient } from "@/lib/clients";

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, ease: "easeOut" },
};

export default function EnhancedTrustedBySection() {
  const [clients, setClients] = useState<TrustedClient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await fetch("/api/trusted-clients");
      if (response.ok) {
        const data = await response.json();
        setClients(data);
      }
    } catch (error) {
      console.error("Error fetching clients:", error);
    } finally {
      setLoading(false);
    }
  };

  const educationalClients = [
    {
      name: "Sankalchand Patel University (SPU)",
      description:
        "Organized expert sessions, GitHub training, and hands-on internship programs for B.Tech and BCA students.",
      icon: GraduationCap,
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "LJ University",
      description:
        "Internship & training partner for live projects in Python, Java, MERN, and UI/UX. Recognized for quality mentorship.",
      icon: GraduationCap,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "GLS University",
      description:
        "Guided students through industrial visits, project mentorship, and certificate programs in modern tech stacks.",
      icon: GraduationCap,
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Marwadi University",
      description:
        "Delivered insightful industrial visits and startup-focused sessions on branding and development.",
      icon: GraduationCap,
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Kameshwar College",
      description:
        "Conducted expert lectures and portfolio-based training for bridging the industry-academia gap.",
      icon: GraduationCap,
      color: "from-indigo-500 to-purple-500",
    },
  ];

  const corporateClients = [
    {
      name: "SafeTouch Finland",
      description:
        "Successfully delivered an international-level hygiene brand website with branding support for the Finnish market.",
      icon: Globe,
      color: "from-green-500 to-teal-500",
    },
    {
      name: "MJ Infra",
      description:
        "Developed a powerful real estate application with map-based property listings and modern UI/UX.",
      icon: Building,
      color: "from-teal-500 to-cyan-500",
    },
    {
      name: "Goyal Group",
      description:
        "Worked on custom branding, social media marketing, and digital solutions across multiple business verticals.",
      icon: Building,
      color: "from-pink-500 to-rose-500",
    },
    {
      name: "Rebel Rides",
      description:
        "Designed a unique custom bike rental website with interactive booking and strong visual identity.",
      icon: Building,
      color: "from-yellow-500 to-orange-500",
    },
    {
      name: "First Cry",
      description:
        "Delivered a stylish kids clothing website with premium branded products and eCommerce features.",
      icon: Building,
      color: "from-blue-500 to-indigo-500",
    },
    {
      name: "Vedic Aromas",
      description:
        "Exceptional logo and packaging design services with deep understanding of creative brand vision.",
      icon: Building,
      color: "from-purple-500 to-indigo-500",
    },
    {
      name: "CleanZone Dubai",
      description:
        "Web development and booking system integration with WhatsApp support for UAE service market.",
      icon: Building,
      color: "from-blue-400 to-blue-600",
    },
  ];

  const trustFactors = [
    "Transparent communication and milestone-based delivery",
    "Dedicated team for design, development, and digital marketing",
    "Customized solutions tailored to client goals",
    "Experience across 25+ industry verticals",
    "Certified internship and project support for colleges",
  ];

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading trusted partners...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            🌟 Trusted by Leading Institutions & Reputed Brands
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            At Tech Innovation Pvt. Ltd., we take pride in being a trusted
            technology partner for top universities, growing startups, and
            established businesses across multiple industries. Our work reflects
            a deep commitment to quality, innovation, and timely delivery.
          </p>
        </motion.div>

        {/* Educational Collaborations */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              🎓 Educational Collaborations & Academic Trust
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We have collaborated with several leading universities and
              colleges to provide real-world exposure through internships,
              industrial visits, seminars, workshops, and final year project
              support:
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {educationalClients.map((client, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4 mb-4">
                      <motion.div
                        className={`w-16 h-16 bg-gradient-to-br ${client.color} rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <client.icon className="h-8 w-8 text-white" />
                      </motion.div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-800 mb-2">
                          ✅ {client.name}
                        </h4>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {client.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Corporate Clientele */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              🏢 Corporate & Industry Clientele
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our services are also trusted by industry-leading businesses from
              various sectors like real estate, e-commerce, fashion, rentals,
              and international markets:
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {corporateClients.map((client, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4 mb-4">
                      <motion.div
                        className={`w-16 h-16 bg-gradient-to-br ${client.color} rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <client.icon className="h-8 w-8 text-white" />
                      </motion.div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-800 mb-2">
                          🏢 {client.name}
                        </h4>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {client.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Why Clients Trust Us */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              🌟 Why Clients Trust Tech Innovation?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {trustFactors.map((factor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-3"
              >
                <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                <span className="text-gray-700 font-medium">{factor}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Dynamic Clients from CMS */}
        {clients.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-20"
          >
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-gray-800 mb-4">
                🤝 Additional Trusted Partners
              </h3>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {clients.map((client, index) => (
                <motion.div
                  key={client._id?.toString()}
                  variants={scaleIn}
                  whileHover={{ y: -10, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white h-full">
                    <CardContent className="p-8 text-center">
                      <motion.div
                        className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Building className="h-12 w-12 text-white" />
                      </motion.div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {client.name}
                      </h3>
                      <p className="text-purple-600 font-medium mb-3">
                        {client.industry}
                      </p>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {client.description}
                      </p>
                      {client.website && (
                        <a
                          href={client.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                        >
                          Visit Website →
                        </a>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Star,
  Quote,
  Building,
  GraduationCap,
  Palette,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import type { TrustedClient } from "@/lib/clients";
import ProjectsSection from "@/components/projects-section";
import TrustedBySection from "@/components/trusted-by-section";
import TestimonialsSection from "@/components/testimonials-section";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
};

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

export default function ClientsPage() {
  const [clients, setClients] = useState<TrustedClient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

    fetchClients();
  }, []);

  const iconMap: { [key: string]: any } = {
    Building,
    GraduationCap,
    Palette,
    TrendingUp,
  };

  const isHeroInView = true; // Hero always true
  const heroRef = useRef(null);
  const clientsRef = useRef(null);
  const testimonialsRef = useRef(null);
  const caseStudiesRef = useRef(null);
  const ctaRef = useRef(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-xl">Loading clients...</p>
        </div>
      </div>
    );
  }

  const testimonials = [
    {
      name: "Dr. Priya Shah",
      position: "Head of IT Department",
      company: "Sankalchand Patel University",
      text: "The internship program designed by Tech Innovation has been outstanding. Our students gained practical industry experience, and the curriculum was perfectly aligned with current market demands.",
      rating: 5,
      project: "Student Internship Program",
      avatar: "PS",
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Amit Kumar",
      position: "Business Owner",
      company: "Patel Invitation",
      text: "Their digital marketing strategies significantly improved our online presence. We saw a 300% increase in online inquiries within just 3 months. The team is professional and delivers results.",
      rating: 5,
      project: "Digital Marketing Campaign",
      avatar: "AK",
      color: "from-pink-500 to-rose-500",
    },

    {
      name: "Prof. Kiran Mehta",
      position: "Academic Coordinator",
      company: "Sankalchand Patel University",
      text: "Tech Innovation's training methodology is excellent. They provide hands-on experience with real-world projects, making our students industry-ready from day one.",
      rating: 5,
      project: "Technical Training Program",
      avatar: "KM",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Ravi Sharma",
      position: "Operations Head",
      company: "Patel Invitation",
      text: "The custom software solution they developed streamlined our entire workflow. What used to take hours now takes minutes. ROI was achieved within the first quarter itself.",
      rating: 5,
      project: "Custom Business Software",
      avatar: "RS",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  const caseStudies = [
    {
      client: "Sankalchand Patel University",
      project: "Student Training Program",
      challenge:
        "Bridge the gap between academic curriculum and industry requirements",
      solution:
        "Designed comprehensive internship programs with hands-on projects and industry mentorship",
      results: [
        "95% student satisfaction rate",
        "80% job placement rate",
        "Industry-relevant curriculum",
        "Real project experience",
      ],
      duration: "6 months",
      technologies: ["Python", "React", "Node.js", "Database Design"],
      color: "from-green-500 to-emerald-500",
      icon: GraduationCap,
    },
    {
      client: "Patel Invitation",
      project: "Digital Transformation",
      challenge: "Limited online presence and manual business processes",
      solution:
        "Complete digital marketing strategy with custom business management software",
      results: [
        "300% increase in online inquiries",
        "Automated workflow processes",
        "Enhanced brand visibility",
        "Improved customer engagement",
      ],
      duration: "4 months",
      technologies: ["SEO", "Social Media", "Custom Software", "Analytics"],
      color: "from-pink-500 to-rose-500",
      icon: Palette,
    },
  ];

  return (
    <div className="min-h-screen  overflow-hidden">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="h-[70vh] max-lg:h-[60vh] py-20 bg-gradient-to-br from-slate-700 via-purple-700 to-slate-700 text-white relative"
      >
        <div className="container mx-auto px-4 text-center relative z-10 py-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              Our{" "}
              <motion.span
                className="gradient-text"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                style={{
                  background:
                    "linear-gradient(45deg, #06b6d4, #8b5cf6, #ec4899, #06b6d4)",
                  backgroundSize: "300% 300%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Clients
              </motion.span>
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto"
          >
            Trusted by leading organizations to deliver exceptional technology
            solutions
          </motion.p>
        </div>
      </section>

      {/* Client Logos */}
      <TrustedBySection />
      {/* Projects Section */}
      <ProjectsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Case Studies */}
      <section
        ref={caseStudiesRef}
        className="py-20 bg-gradient-to-br from-gray-50 to-white"
      >
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
          >
            Case Studies
          </motion.h2>

          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="border-0 shadow-2xl bg-white overflow-hidden">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div>
                        <div className="flex items-center mb-6">
                          <motion.div
                            className={`w-16 h-16 bg-gradient-to-br ${study.color} rounded-2xl flex items-center justify-center mr-4 shadow-lg`}
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            <study.icon className="h-8 w-8 text-white" />
                          </motion.div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-800">
                              {study.project}
                            </h3>
                            <p className="text-purple-600 font-medium">
                              {study.client}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-gray-800 mb-2">
                              Challenge:
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                              {study.challenge}
                            </p>
                          </div>

                          <div>
                            <h4 className="font-semibold text-gray-800 mb-2">
                              Solution:
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                              {study.solution}
                            </p>
                          </div>

                          <div className="flex items-center space-x-4 pt-2">
                            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                              {study.duration}
                            </span>
                            <TrendingUp className="h-5 w-5 text-green-500" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="mb-6">
                          <h4 className="font-semibold text-gray-800 mb-4">
                            Results Achieved:
                          </h4>
                          <div className="space-y-3">
                            {study.results.map((result, resultIndex) => (
                              <motion.div
                                key={resultIndex}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                  delay: index * 0.2 + resultIndex * 0.1,
                                }}
                                className="flex items-center"
                              >
                                <div className="w-3 h-3 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                                <span className="text-gray-600">{result}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-gray-800 mb-4">
                            Technologies Used:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {study.technologies.map((tech, techIndex) => (
                              <motion.span
                                key={techIndex}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                  delay: index * 0.2 + techIndex * 0.05,
                                }}
                                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                              >
                                {tech}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={ctaRef}
        className="py-20 bg-gradient-to-br from-slate-700 via-purple-700 to-slate-700 text-white"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Join Our Success Stories
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed"
            >
              Ready to become our next success story? Let's discuss how we can
              help transform your business.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <a href="/contact" className="inline-block">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold px-12 py-4 rounded-full shadow-2xl text-lg">
                    Start Your Project{" "}
                    <ArrowRight className="ml-2 h-6 w-6 inline" />
                  </button>
                </motion.div>
              </a>
              <a href="/services" className="inline-block">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button className="border-2 border-white text-white hover:bg-white hover:text-slate-700 font-semibold px-12 py-4 rounded-full bg-transparent backdrop-blur-sm text-lg transition-all duration-300">
                    View Our Services
                  </button>
                </motion.div>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

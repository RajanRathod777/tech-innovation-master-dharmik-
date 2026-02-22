"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Code,
  Palette,
  Globe,
  TrendingUp,
  Users,
  Star,
  ChevronLeft,
  ChevronRight,
  Zap,
  Shield,
  Award,
  Clock,
  MapPin,
  Phone,
  Mail,
  Smartphone,
} from "lucide-react";
import Image from "next/image";

import TestimonialsSection from "@/components/testimonials-section";
import type { Service } from "@/lib/services";
import type { GeneralContent } from "@/lib/content";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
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
  transition: { duration: 0.5, ease: "easeOut" },
};

export default function HomePage() {
  const [stats, setStats] = useState<any[]>([]);
  const [whyChooseUs, setWhyChooseUs] = useState<any[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  const isHeroInView = true; // Hero should always animate on mount
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const whyChooseRef = useRef(null);
  const testimonialsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [statsRes, whyRes, servicesRes] = await Promise.all([
          fetch("/api/content?type=statistic"),
          fetch("/api/content?type=why-choose-us"),
          fetch("/api/services"),
        ]);

        if (statsRes.ok) {
          const data = await statsRes.json();
          setStats(data.map((c: GeneralContent) => c.data));
        }
        if (whyRes.ok) {
          const data = await whyRes.json();
          setWhyChooseUs(data.map((c: GeneralContent) => c.data));
        }
        if (servicesRes.ok) {
          const data = await servicesRes.json();
          setServices(data.slice(0, 6)); // Limit to 6 for homepage
        }
      } catch (error) {
        console.error("Error fetching homepage content:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  const iconMap: { [key: string]: any } = {
    Code,
    Users,
    Globe,
    Award,
    Zap,
    Shield,
    Smartphone,
    TrendingUp,
    Palette,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-xl">Loading Tech Innovation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-700 via-purple-700 to-slate-700"
      >
        <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="inline-block p-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
              <motion.h1
                className="text-6xl md:text-8xl font-bold mb-4"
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
                Innovate. Build. <span className="text-yellow-400">Grow.</span>
              </motion.h1>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl md:text-2xl mb-12 opacity-90 max-w-4xl mx-auto"
          >
            Transforming ideas into digital reality with cutting-edge technology
            solutions
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link href="/services">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-full shadow-2xl"
                >
                  Explore Services <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </Link>
            <Link href="/contact">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-slate-700 px-8 py-4 rounded-full bg-transparent backdrop-blur-sm"
                >
                  Get Started
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-white rounded-full mt-2"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
          </div>
        </motion.div>
      </section>

      {/* About Us Short Intro */}
      <section
        ref={aboutRef}
        className="py-20 bg-gradient-to-br from-gray-50 to-white"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              About Tech Innovation
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed"
            >
              We are a dynamic technology company dedicated to delivering
              innovative solutions that drive business growth. With expertise
              spanning multiple domains, we transform complex challenges into
              simple, elegant solutions.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link href="/about">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full shadow-lg">
                    Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-br from-slate-700 via-purple-700 to-slate-700 text-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-16"
          >
            Our Journey in Numbers
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {stats.map((stat: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="text-center group"
              >
                <div
                  className={`w-20 h-20 bg-gradient-to-br ${stat.color || "from-purple-500 to-pink-500"} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-2xl transition-all duration-300`}
                >
                  <span className="text-2xl">
                    {(() => {
                      const Icon = iconMap[stat.icon];
                      return Icon ? (
                        <Icon className="h-8 w-8 text-white" />
                      ) : (
                        stat.icon || "📊"
                      );
                    })()}
                  </span>
                </div>
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us / Core Values Section */}
      <section
        ref={whyChooseRef}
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
            Why Choose Tech Innovation?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {whyChooseUs.length > 0
              ? whyChooseUs.map((reason, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="group"
                  >
                    <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white">
                      <CardContent className="p-8 text-center">
                        <div
                          className={`w-20 h-20 bg-gradient-to-br ${reason.color || "from-cyan-500 to-purple-600"} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                        >
                          {(() => {
                            const Icon = iconMap[reason.icon];
                            return Icon ? (
                              <Icon className="h-10 w-10 text-white" />
                            ) : (
                              <span className="text-3xl">
                                {reason.icon || "✨"}
                              </span>
                            );
                          })()}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">
                          {reason.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {reason.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              : /* Fallback if dynamic data isn't loaded yet */
                [
                  {
                    icon: "🌍",
                    title: "Global Reach",
                    description:
                      "Serving clients from Dubai, India, and across the globe.",
                    color: "from-green-500 to-emerald-500",
                  },
                  {
                    icon: "👥",
                    title: "Expert Team",
                    description:
                      "Professional team dedicated to high-quality design and development.",
                    color: "from-blue-500 to-cyan-500",
                  },
                  {
                    icon: "⭐",
                    title: "Quality First",
                    description:
                      "Committed to delivering premium results for every project.",
                    color: "from-purple-500 to-pink-500",
                  },
                ].map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    className="group"
                  >
                    <Card className="h-full border-0 shadow-xl bg-white">
                      <CardContent className="p-8 text-center">
                        <div
                          className={`w-20 h-20 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                        >
                          <span className="text-3xl">{value.icon}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">
                          {value.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {value.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
            bitumen{" "}
          </div>
        </div>
      </section>

      {/* Office Locations Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
          >
            Our Global Presence
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* India Office */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-orange-50 to-green-50 overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                      <Image
                        src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png?20240827082344"
                        alt="India Flag"
                        width={40}
                        height={40}
                        className="rounded-md"
                      />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 uppercase">
                        India
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <MapPin className="h-6 w-6 text-orange-500 mr-4 flex-shrink-0 mt-1" />
                      <span className="text-gray-700 text-lg">
                        Shyamal Cross Road, Ahmedabad
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-6 w-6 text-green-600 mr-4 flex-shrink-0" />
                      <span className="text-gray-700 text-lg">
                        +91 9512639191
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0" />
                      <span className="text-gray-700 text-lg">
                        techinnovationpvtltd@gmail.com
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Finland Office */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                      <Image
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Flag_of_Finland.svg/1200px-Flag_of_Finland.svg.png?20230220191416"
                        alt="Finland Flag"
                        width={40}
                        height={40}
                        className="rounded-md"
                      />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 uppercase">
                        Finland
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <MapPin className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                      <span className="text-gray-700 text-lg">
                        Vesitorninkatu 9 B 16 05820 HYVINKAA
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-6 w-6 text-purple-600 mr-4 flex-shrink-0" />
                      <span className="text-gray-700 text-lg">
                        +358 41 3657911
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Domains */}
      <section ref={servicesRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
          >
            Our Domains
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.length > 0
              ? services.map((service, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="group h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white overflow-hidden">
                      <CardContent className="p-8 text-center h-full flex flex-col">
                        <motion.div
                          className="mb-6 relative"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <div
                            className={`w-20 h-20 bg-gradient-to-br ${service.color || "from-blue-500 to-purple-500"} rounded-2xl flex items-center justify-center mx-auto shadow-lg`}
                          >
                            {(() => {
                              const Icon = iconMap[service.icon] || Globe;
                              return <Icon className="h-10 w-10 text-white" />;
                            })()}
                          </div>
                          <motion.div
                            className={`absolute inset-0 w-20 h-20 bg-gradient-to-br ${service.color || "from-blue-500 to-purple-500"} rounded-2xl mx-auto opacity-20 blur-xl`}
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                            }}
                          />
                        </motion.div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 flex-grow leading-relaxed">
                          {service.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              : /* Fallback Services */
                [
                  {
                    title: "Web Development",
                    description:
                      "Modern, responsive websites built with latest tech.",
                    color: "from-blue-500 to-cyan-500",
                    icon: "Code",
                  },
                  {
                    title: "App Development",
                    description: "Premium mobile apps for iOS and Android.",
                    color: "from-purple-500 to-pink-500",
                    icon: "Smartphone",
                  },
                  {
                    title: "UI/UX Design",
                    description: "Intuitive designs that delight your users.",
                    color: "from-orange-500 to-red-500",
                    icon: "Palette",
                  },
                  {
                    title: "Digital Marketing",
                    description: "Full-scale marketing strategies for growth.",
                    color: "from-green-500 to-emerald-500",
                    icon: "TrendingUp",
                  },
                  {
                    title: "Cloud Solutions",
                    description: "Scalable and secure cloud infrastructure.",
                    color: "from-blue-600 to-indigo-600",
                    icon: "Globe",
                  },
                  {
                    title: "Cyber Security",
                    description:
                      "Protecting your digital assets with advanced security.",
                    color: "from-red-600 to-rose-600",
                    icon: "Shield",
                  },
                ].map((service, index) => (
                  <motion.div key={index}>
                    <Card className="h-full border-0 shadow-lg bg-white">
                      <CardContent className="p-8 text-center">
                        <div
                          className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                        >
                          {(() => {
                            const Icon = iconMap[service.icon] || Globe;
                            return <Icon className="h-10 w-10 text-white" />;
                          })()}
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {service.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
          </motion.div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Contact CTA */}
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
              Let's Build Something Together
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed"
            >
              Ready to transform your ideas into reality? Get in touch with us
              today and let's create something amazing.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link href="/contact">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold px-12 py-4 rounded-full shadow-2xl text-lg"
                  >
                    Start Your Project <ArrowRight className="ml-2 h-6 w-6" />
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

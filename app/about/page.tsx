"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Target,
  Eye,
  User,
  Users,
  Briefcase,
  GraduationCap,
  Award,
  Zap,
  Heart,
  Lightbulb,
} from "lucide-react";
import CoreValuesSection from "@/components/core-values-section";
import Image from "next/image";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, ease: "easeOut" },
};

export default function AboutPage() {
  const [counters, setCounters] = useState({
    interns: 0,
    projects: 0,
    partners: 0,
  });

  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const visionRef = useRef(null);
  const founderRef = useRef(null);
  const achievementsRef = useRef(null);
  const valuesRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isStoryInView = useInView(storyRef, { once: true });
  const isVisionInView = useInView(visionRef, { once: true });
  const isFounderInView = useInView(founderRef, { once: true });
  const isAchievementsInView = useInView(achievementsRef, { once: true });
  const isValuesInView = useInView(valuesRef, { once: true });

  const achievements = [
    {
      icon: Users,
      label: "Interns Trained",
      value: 100,
      suffix: "+",
      color: "from-blue-500 to-cyan-500",
      description: "Successfully trained professionals",
    },
    {
      icon: Briefcase,
      label: "Projects Completed",
      value: 50,
      suffix: "+",
      color: "from-purple-500 to-pink-500",
      description: "Delivered with excellence",
    },
    {
      icon: GraduationCap,
      label: "Partner Colleges",
      value: 20,
      suffix: "+",
      color: "from-green-500 to-emerald-500",
      description: "Educational partnerships",
    },
  ];

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Heart,
      title: "Passion",
      description:
        "Our team is driven by genuine passion for technology and helping businesses succeed.",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We maintain the highest standards in everything we do, from code quality to client service.",
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: Zap,
      title: "Agility",
      description:
        "We adapt quickly to changing requirements and deliver solutions with speed and precision.",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  useEffect(() => {
    if (isAchievementsInView) {
      const animateCounter = (target: number, key: string) => {
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }));
        }, 30);
      };

      animateCounter(100, "interns");
      animateCounter(50, "projects");
      animateCounter(20, "partners");
    }
  }, [isAchievementsInView]);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="h-[70vh] max-lg:h-[60vh] py-20 bg-gradient-to-br from-slate-700 via-purple-700 to-slate-700 text-white relative"
      >
        <div className="container mx-auto px-4 text-center relative z-10 py-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              About{" "}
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
                Tech Innovation
              </motion.span>
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto"
          >
            Pioneering the future of technology with innovative solutions and
            exceptional talent development
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section
        ref={storyRef}
        className="py-20 bg-gradient-to-br from-gray-50 to-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
            >
              Our Story
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={isStoryInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <Card className="card-hover border-0 shadow-2xl bg-white overflow-hidden h-72 max-sm:h-96">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <p className="text-lg text-gray-600 leading-relaxed text-justify">
                        Tech Innovation IT Solution is a forward thinking
                        organization committed to delivering innovative
                        technology solutions and fostering growth across diverse
                        industries. Established with the vision of bridging the
                        gap between creativity and technical excellence, we
                        empower businesses and individuals to excel in the
                        digital age.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={isStoryInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="w-full h-72 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-3xl flex items-center justify-center relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-white/10"
                    animate={{
                      background: [
                        "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
                        "radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
                        "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  />
                  <div className="text-center text-white z-10">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 20,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "linear",
                      }}
                      className="w-32 h-32 border-4 border-white/30 rounded-full flex items-center justify-center mb-6 mx-auto"
                    >
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                        <Lightbulb className="h-10 w-10 text-white" />
                      </div>
                    </motion.div>
                    <h3 className="text-2xl font-bold">Innovation Driven</h3>
                    <p className="text-white/80 mt-2">Since Day One</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section ref={visionRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isVisionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
          >
            Vision & Mission
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isVisionInView ? "animate" : "initial"}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="group h-96 max-sm:h-80 xl:h-72 border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden">
                <CardContent className="p-8 h-full flex flex-col">
                  <div className="flex items-center mb-6">
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Eye className="h-8 w-8 text-white" />
                    </motion.div>
                    <h3 className="text-3xl font-bold text-gray-800">
                      Our Vision
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed flex-grow text-lg text-justify ">
                    To be a leader in innovative IT solutions, fostering a
                    culture of learning, collaboration.
                  </p>
                  <motion.div
                    className=" h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={isVisionInView ? { width: "100%" } : {}}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="group h-96  border-0 shadow-xl xl:h-72 bg-gradient-to-br from-cyan-50 to-blue-50 overflow-hidden">
                <CardContent className="p-8 h-full flex flex-col ">
                  <div className="flex items-center mb-6">
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Target className="h-8 w-8 text-white" />
                    </motion.div>
                    <h3 className="text-3xl font-bold text-gray-800">
                      Our Mission
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed flex-grow text-lg text-justify">
                    To revolutionize industries by blending technology,
                    creativity, and innovation, while nurturing talent and
                    creating impactful digital solutions.
                  </p>
                  <motion.div
                    className=" h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={isVisionInView ? { width: "100%" } : {}}
                    transition={{ duration: 1, delay: 0.7 }}
                  />
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section
        ref={valuesRef}
        className="py-20 bg-gradient-to-br from-gray-50 to-white"
      >
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
          >
            Our Values
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isValuesInView ? "animate" : "initial"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.05 }}
                className="text-center group"
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white h-full">
                  <CardContent className="p-8">
                    <motion.div
                      className={`w-20 h-20 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <value.icon className="h-10 w-10 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-4 text-gray-800">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* Core Values Section */}

      <CoreValuesSection />

      {/* Founder */}
      {/* <section ref={founderRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isFounderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
          >
            Meet Our Founder
          </motion.h2>

          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={isFounderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              
              <Card className="border-0 shadow-2xl bg-white overflow-hidden">
                <CardContent className="p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isFounderInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="mx-auto text-center lg:text-left"
                    >
                      <motion.div
                        className="w-64 h-64 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-8 shadow-2xl overflow-hidden"
                        whileHover={{ scale: 1.05, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Image
                            src="/founder.jpg" // Relative to public folder
                            alt=" Logo"
                            width={300} // set actual width
                            height={300} // set actual height
                          />
                        <motion.div
                          className="absolute inset-0 w-64 h-64 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full opacity-20 blur-2xl"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{
                            duration: 3,
                            repeat: Number.POSITIVE_INFINITY,
                          }}
                        />
                      </motion.div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 60 }}
                      animate={isFounderInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-4xl font-bold text-gray-800 mb-2">
                          Founder & CEO
                        </h3>
                        <p className="text-purple-600 text-xl font-medium mb-6">
                          Tech Innovation Pvt. Ltd.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <p className="text-gray-600 leading-relaxed text-lg">
                          With over 5 years of experience in the technology
                          industry, our founder brings a wealth of knowledge in
                          software development, digital marketing, and talent
                          development.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg">
                          Their vision of creating a bridge between industry
                          needs and academic preparation has been the driving
                          force behind Tech Innovation's success.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg">
                          Passionate about mentoring young talent and delivering
                          innovative solutions, they continue to lead the
                          company towards new heights of excellence and
                          innovation.
                        </p>
                      </div>

                      <motion.div
                        className="flex space-x-4 pt-4"
                        initial={{ opacity: 0 }}
                        animate={isFounderInView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.8 }}
                      >
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600">
                            4+
                          </div>
                          <div className="text-sm text-gray-500">
                            Years Experience
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-cyan-600">
                            100+
                          </div>
                          <div className="text-sm text-gray-500">
                            Students Mentored
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-pink-600">
                            50+
                          </div>
                          <div className="text-sm text-gray-500">
                            Projects Led
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section> */}

      {/* Achievements */}
      <section
        ref={achievementsRef}
        className="py-20 bg-gradient-to-br from-slate-700 via-purple-700 to-slate-700 text-white"
      >
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isAchievementsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-16"
          >
            Our Achievements
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isAchievementsInView ? "animate" : "initial"}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ scale: 1.05, y: -10 }}
                className="text-center group"
              >
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-500 h-full">
                  <CardContent className="p-8">
                    <motion.div
                      className={`w-20 h-20 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <achievement.icon className="h-10 w-10 text-white" />
                    </motion.div>

                    <motion.div
                      className="text-5xl font-bold mb-2"
                      initial={{ scale: 0 }}
                      animate={isAchievementsInView ? { scale: 1 } : {}}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                    >
                      {index === 0
                        ? counters.interns
                        : index === 1
                          ? counters.projects
                          : counters.partners}
                      {achievement.suffix}
                    </motion.div>

                    <h3 className="text-xl font-bold mb-2">
                      {achievement.label}
                    </h3>
                    <p className="text-white/80 text-sm">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

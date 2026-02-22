"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Clock, Heart } from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

export default function CoreValuesSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true })

  const coreValues = [
    {
      icon: Award,
      title: "Quality",
      description:
        "Our highly skilled professionals work hard in order to deliver high-quality code that is easy to maintain and flexible to the changes. We follow best-recommended industry practices for project architecture and code.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Users,
      title: "Client-Oriented Approach",
      description:
        "We always take into account the client's needs and provide transparency of the development process.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "We respect the client's project deadlines and value their time.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Heart,
      title: "Honesty",
      description:
        "We neither over-promise nor under-deliver. We analyze the project tasks against our skill-set. After that, we make a fair estimation and plan the workflow. We don't waste your time and money on needless work.",
      color: "from-purple-500 to-pink-500",
    },
  ]

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
        >
          Our Core Values
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {coreValues.map((value, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <value.icon className="h-8 w-8 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-4">{value.title}</h3>
                      <p className="text-gray-600 leading-relaxed text-justify">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

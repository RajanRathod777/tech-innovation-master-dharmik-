"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import {
  Smartphone,
  Building,
  ShoppingCart,
  Settings,
  Globe,
  Shield,
  Sparkles,
  Code,
  Palette,
  Database,
} from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  category: string
  technologies?: string[]
  index: number
}

const categoryIcons = {
  mobile: Smartphone,
  "real-estate": Building,
  ecommerce: ShoppingCart,
  erp: Settings,
  website: Globe,
  health: Shield,
  design: Palette,
  development: Code,
  database: Database,
  default: Sparkles,
}

const categoryColors = {
  mobile: "from-blue-500 to-cyan-500",
  "real-estate": "from-green-500 to-emerald-500",
  ecommerce: "from-purple-500 to-pink-500",
  erp: "from-orange-500 to-red-500",
  website: "from-indigo-500 to-purple-500",
  health: "from-teal-500 to-cyan-500",
  design: "from-pink-500 to-rose-500",
  development: "from-yellow-500 to-orange-500",
  database: "from-gray-500 to-slate-500",
  default: "from-violet-500 to-purple-500",
}

export default function ProjectCard({ title, description, category, technologies, index }: ProjectCardProps) {
  const IconComponent = categoryIcons[category as keyof typeof categoryIcons] || categoryIcons.default
  const colorClass = categoryColors[category as keyof typeof categoryColors] || categoryColors.default

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group"
    >
      <Card className="h-full bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-500 overflow-hidden">
        <CardContent className="p-8 text-center text-white h-full flex flex-col">
          {/* Icon */}
          <motion.div
            className={`w-20 h-20 bg-gradient-to-br ${colorClass} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <IconComponent className="h-10 w-10 text-white" />
          </motion.div>

          {/* Title */}
          <h3 className="text-xl font-bold mb-4 group-hover:text-cyan-400 transition-colors duration-300">{title}</h3>

          {/* Description */}
          <p className="text-white/80 leading-relaxed flex-grow mb-6">{description}</p>

          {/* Technologies */}
          {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 justify-center">
              {technologies.map((tech, techIndex) => (
                <motion.span
                  key={techIndex}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + techIndex * 0.05 }}
                  className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium text-white/90"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

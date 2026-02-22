"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Linkedin,
  Instagram,
  Palette,
  Code,
  Smartphone,
  Search,
  Megaphone,
  GraduationCap,
  Globe,
  TrendingUp,
  Laptop,
} from "lucide-react";
import Image from "next/image";
import { SiWhatsapp } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Clients", href: "/clients" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    { name: "Web Design", icon: Palette },
    { name: "Graphic Design", icon: Globe },
    { name: "Web Development", icon: Code },
    { name: "App Development", icon: Smartphone },
    { name: "Seo", icon: Search },
    { name: "Digital Marketing", icon: TrendingUp },
    { name: "Internship Programs", icon: GraduationCap },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: "http://www.linkedin.com/in/vivekthakkar21",
      color: "hover:text-blue-600",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/techinnovationitsolution?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      color: "hover:text-pink-400",
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-700 via-purple-700 to-slate-700 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Link href="/" className="flex items-center space-x-3 group">
              <Image
                src="/logo.png" // Relative to public folder
                alt=" Logo"
                width={220} // set actual width
                height={120} // set actual height
              />
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Transforming ideas into digital reality with cutting-edge
              technology solutions and comprehensive training programs.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${social.color}`}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
              <motion.a
                href={
                  "https://api.whatsapp.com/send?phone=919512639191&text=Hello%20Tech%20Innovation%20Team!"
                }
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className={`w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300`}
              >
                <SiWhatsapp className="h-6 w-6 text-white" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-cyan-400">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center group"
                  >
                    <ArrowRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-cyan-400">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.li
                    key={service.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href="/services"
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 cursor-pointer flex items-center group"
                    >
                      <Icon className="h-4 w-4 mr-3 text-cyan-400/70 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-300" />
                      {service.name}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-cyan-400">
              Our Offices
            </h3>

            {/* India Office */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-2 mb-2">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png?20240827082344" // Make sure you have this image in your public/flags directory
                  alt="India Flag"
                  width={40}
                  height={40}
                  className="rounded-md"
                />
                <span className="font-semibold text-white">
                  India (Ahmedabad){" "}
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-cyan-400 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-300">
                    Shyamal Cross Road, Ahmedabad
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-cyan-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">
                    +91 95126 39191 / +91 94291 51814
                  </span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-cyan-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">
                    techinnovationpvtltd@gmail.com
                  </span>
                </div>
              </div>
            </div>

            {/* finland Office */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-2">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Flag_of_Finland.svg/1200px-Flag_of_Finland.svg.png?20230220191416" // Make sure you have this image in your public/flags directory
                  alt="Finland Flag"
                  width={40}
                  height={40}
                  className="rounded-md"
                />
                <span className="font-semibold text-white">Finland</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-cyan-400 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-300 leading-tight">
                    Vesitorninkatu 9 B 16 05820 HYVINKAA
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-cyan-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">+358 41 3657911</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-800 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Tech Innovation Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-300"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-300"
              >
                Terms of Service
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-300"
              >
                Cookie Policy
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

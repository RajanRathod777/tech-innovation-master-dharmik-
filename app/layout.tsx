import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Tech Innovation Pvt. Ltd. - IT Solutions | Innovate. Build. Grow.",
  description:
    "Leading IT solutions company providing Python development, UI/UX design, MERN stack solutions, digital marketing, and comprehensive internship programs in Ahmedabad, Gujarat.",
  keywords:
    "IT solutions, technology, software development, internship, python, MERN stack, UI/UX design, digital marketing, Ahmedabad, Gujarat, tech innovation",
  generator: 'v0.dev',
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

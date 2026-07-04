"use client"

import { motion } from "framer-motion"
import { Landmark, ArrowRight, BookOpen } from "lucide-react"
import Link from "next/link"

const floatingWords = [
  "Bonjour", "Merci", "S'il vous plaît", "Au revoir",
  "Ça va?", "Oui", "Non", "Parfait",
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const child = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-navy">
      <div className="absolute inset-0 flag-gradient opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-navy" />

      <div className="absolute inset-0 flex">
        <div className="flex-1 bg-french-blue/20" />
        <div className="flex-1 bg-white/5" />
        <div className="flex-1 bg-french-red/20" />
      </div>

      <div className="absolute top-20 left-10 animate-float">
        <Landmark className="w-16 h-16 text-french-blue/30" />
      </div>
      <div className="absolute bottom-32 right-16 animate-float" style={{ animationDelay: "2s" }}>
        <Landmark className="w-12 h-12 text-french-red/30" />
      </div>

      {floatingWords.map((word, i) => (
        <motion.span
          key={word}
          className="absolute text-sm font-medium text-white/20 bg-white/5 px-3 py-1 rounded-full backdrop-blur-sm"
          style={{
            top: `${15 + (i * 9) % 70}%`,
            left: `${5 + (i * 12) % 90}%`,
          }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay: i * 0.4,
          }}
        >
          {word}
        </motion.span>
      ))}

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.p
            variants={child}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-sm border border-white/10"
          >
            <BookOpen className="w-4 h-4 text-french-blue" />
            AI-Powered DELF A1 Learning Platform
          </motion.p>

          <motion.h1
            variants={child}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
          >
            <span className="text-white">Learn French.</span>{" "}
            <span className="text-gradient">Discover France.</span>
          </motion.h1>

          <motion.p
            variants={child}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Master French with AI-powered lessons, interactive games, and cultural exploration.
            Your journey to DELF A1 starts here.
          </motion.p>

          <motion.div
            variants={child}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              href="/courses"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-french-blue text-white font-semibold text-lg hover:bg-french-blue/90 transition-all duration-300 shadow-lg shadow-french-blue/25 hover:shadow-french-blue/40 hover:-translate-y-0.5"
            >
              Start Learning
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/france-explorer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/20 text-white font-semibold text-lg hover:bg-white/10 hover:border-white/30 transition-all duration-300"
            >
              Explore France
            </Link>
          </motion.div>

          <motion.div
            variants={child}
            className="flex flex-wrap items-center justify-center gap-8 pt-8"
          >
            {[
              { value: "50K+", label: "Active Learners" },
              { value: "10K+", label: "Lessons Completed" },
              { value: "500K+", label: "XP Earned" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import { BookOpen, Zap } from "lucide-react"
import Link from "next/link"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { modules } from "@/data/courses"

const featuredModules = modules.slice(0, 4)

export function FeaturedLessons() {
  return (
    <section className="py-20 px-4 bg-light-bg dark:bg-dark-navy">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredModules.map((mod, i) => {
            const totalLessons = mod.lessons.length
            const totalXP = mod.lessons.reduce((sum, l) => sum + l.xp, 0)
            const progress = mod.progress ?? 0

            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href="/courses" className="block h-full">
                  <GlassCard className="h-full flex flex-col group cursor-pointer">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-2xl">{mod.icon}</div>
                      <h3 className="font-semibold text-dark-navy dark:text-white group-hover:text-french-blue transition-colors">
                        {mod.title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex-1 leading-relaxed">
                      {mod.description}
                    </p>
                    <div className="flex items-center gap-4 mb-3 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        {totalLessons} lessons
                      </span>
                      <span className="flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-gold" />
                        {totalXP} XP
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500 dark:text-gray-400">Progress</span>
                        <span className="font-medium text-dark-navy dark:text-white">{progress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-french-blue to-french-red"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

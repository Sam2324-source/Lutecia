"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"
import { Compass, Map, ArrowRight } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { FranceMap } from "@/components/france/FranceMap"
import { frenchCities, landmarks } from "@/data/courses"
import { cn } from "@/lib/utils"

const unlockedCount = frenchCities.filter((c) => c.unlocked).length
const totalCount = frenchCities.length

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
}

export default function FranceExplorerPage() {
  const groupedLandmarks = useMemo(() => {
    const groups: Record<string, typeof landmarks> = {}
    for (const landmark of landmarks) {
      if (!groups[landmark.location]) groups[landmark.location] = []
      groups[landmark.location].push(landmark)
    }
    return groups
  }, [])

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="absolute inset-0 flag-gradient opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white dark:via-dark-navy/50 dark:to-dark-navy" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-french-blue/10 text-french-blue text-sm font-medium mb-6 border border-french-blue/20">
              <Compass className="w-4 h-4" />
              Explore France
            </div>
            <SectionTitle
              title="France Explorer"
              subtitle="Discover the beauty of France, one city at a time"
            />
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <FranceMap />
      </section>

      <section className="relative py-16">
        <div className="absolute inset-0 flag-gradient opacity-5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionTitle
              title="Famous Landmarks"
              subtitle="Iconic sites across France"
            />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {landmarks.map((landmark) => (
              <motion.div key={landmark.name} variants={itemVariants}>
                <GlassCard className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <Map className="w-5 h-5 text-french-blue shrink-0 mt-0.5" />
                    <Badge variant="blue" className="text-xs">{landmark.location}</Badge>
                  </div>
                  <h3 className="text-lg font-bold text-dark-navy dark:text-white mb-2">
                    {landmark.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 flex-1 mb-4">
                    {landmark.description}
                  </p>
                  <button className="flex items-center gap-1 text-sm font-medium text-french-blue hover:text-french-blue/80 transition-colors mt-auto">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="text-center py-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-french-blue/10 mb-4">
              <Compass className="w-8 h-8 text-french-blue" />
            </div>
            <h3 className="text-2xl font-bold text-dark-navy dark:text-white mb-2">
              Your Journey Through France
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Complete lessons to unlock more cities
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-french-blue/10 border border-french-blue/20">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-french-blue">{unlockedCount}</span>
                <span className="text-gray-500 dark:text-gray-400">/</span>
                <span className="text-2xl font-bold text-dark-navy dark:text-white">{totalCount}</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Cities Unlocked</span>
            </div>
            <div className="mt-6 max-w-md mx-auto">
              <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(unlockedCount / totalCount) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                  className="h-full rounded-full flag-gradient"
                />
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </section>
    </div>
  )
}

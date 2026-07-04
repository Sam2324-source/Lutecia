"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, Lock, Unlock, ChevronRight } from "lucide-react"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { cn } from "@/lib/utils"
import { frenchCities } from "@/data/courses"
import { CityCard } from "./CityCard"

function ConnectingLines() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 dark:opacity-10" viewBox="0 0 800 600" preserveAspectRatio="none">
      <line x1="400" y1="50" x2="300" y2="150" stroke="#0055a4" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="300" y1="150" x2="500" y2="200" stroke="#0055a4" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="500" y1="200" x2="200" y2="300" stroke="#ef4135" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="200" y1="300" x2="600" y2="350" stroke="#0055a4" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="600" y1="350" x2="350" y2="450" stroke="#ef4135" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="350" y1="450" x2="450" y2="520" stroke="#0055a4" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="450" y1="520" x2="150" y2="400" stroke="#ef4135" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="150" y1="400" x2="700" y2="250" stroke="#0055a4" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="700" y1="250" x2="250" y2="500" stroke="#ef4135" strokeWidth="1" strokeDasharray="4 4" />
    </svg>
  )
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
}

export function FranceMap() {
  const [selectedCity, setSelectedCity] = useState<typeof frenchCities[number] | null>(null)

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/50 dark:bg-dark-navy/30 p-6 md:p-8">
        <ConnectingLines />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 relative z-10"
        >
          {frenchCities.map((city) => (
            <motion.div key={city.name} variants={itemVariants}>
              <div
                className="relative h-full"
                onClick={() => city.unlocked && setSelectedCity(city)}
              >
              <GlassCard
                className={cn(
                  "relative cursor-pointer h-full",
                  !city.unlocked && "opacity-75"
                )}
                hover={city.unlocked}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className={cn(
                      "w-5 h-5",
                      city.unlocked ? "text-french-blue" : "text-gray-400"
                    )} />
                    <h3 className={cn(
                      "text-lg font-bold",
                      city.unlocked ? "text-dark-navy dark:text-white" : "text-gray-500 dark:text-gray-400"
                    )}>
                      {city.name}
                    </h3>
                  </div>
                  {city.unlocked ? (
                    <Unlock className="w-4 h-4 text-success" />
                  ) : (
                    <Lock className="w-4 h-4 text-gray-400" />
                  )}
                </div>

                <Badge variant={city.unlocked ? "blue" : "default"} className="mb-2">
                  {city.region}
                </Badge>

                <p className={cn(
                  "text-sm mb-4",
                  city.unlocked ? "text-gray-600 dark:text-gray-400" : "text-gray-400 dark:text-gray-500"
                )}>
                  {city.description}
                </p>

                {city.unlocked ? (
                  <div className="flex items-center gap-1 text-sm font-medium text-french-blue">
                    <span>Visit</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 dark:text-gray-500 italic">
                    Unlock by completing lessons
                  </p>
                )}
              </GlassCard>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCity && (
          <CityCard city={selectedCity} onClose={() => setSelectedCity(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

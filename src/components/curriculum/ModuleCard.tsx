"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { GlassCard } from "@/components/ui/GlassCard"
import { cn } from "@/lib/utils"
import type { Module } from "@/data/courses"

interface ModuleCardProps {
  module: Module
  className?: string
}

export function ModuleCard({ module, className }: ModuleCardProps) {
  const router = useRouter()
  const totalLessons = module.lessons.length
  const totalXp = module.lessons.reduce((sum, l) => sum + l.xp, 0)
  const completedLessons = module.lessons.filter((l) => l.completed).length
  const progress =
    module.progress ??
    (totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0)

  const isLetter = /^[A-Za-z]$/.test(module.icon)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      onClick={() => router.push(`/courses/${module.id}`)}
      className={cn("cursor-pointer", className)}
    >
      <GlassCard hover>
        <div className="flex items-start gap-4 mb-4">
          {isLetter ? (
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-french-blue/10 text-french-blue font-bold text-lg shrink-0">
              {module.icon}
            </div>
          ) : (
            <span className="text-3xl shrink-0">{module.icon}</span>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-dark-navy dark:text-white truncate">
              {module.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mt-1">
              {module.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4 text-sm text-gray-500 dark:text-gray-400">
          <span>
            {totalLessons} lesson{totalLessons !== 1 ? "s" : ""}
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
          <span>{totalXp} XP</span>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-gray-500 dark:text-gray-400">Progress</span>
            <span className="font-medium text-dark-navy dark:text-white">
              {progress}%
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-full rounded-full flag-gradient"
            />
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
            router.push(`/courses/${module.id}`)
          }}
          className={cn(
            "w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
            progress > 0
              ? "bg-french-blue text-white hover:bg-french-blue/90"
              : "bg-gray-100 dark:bg-gray-800 text-dark-navy dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
          )}
        >
          {progress > 0 ? "Continue" : "Start"}
        </button>
      </GlassCard>
    </motion.div>
  )
}

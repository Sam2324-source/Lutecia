"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Users, GraduationCap, BookOpen, MapPin, Zap } from "lucide-react"
import { GlassCard } from "@/components/ui/GlassCard"
import { formatNumber } from "@/lib/utils"

interface StatItem {
  icon: React.ElementType
  value: number
  suffix: string
  label: string
}

const stats: StatItem[] = [
  { icon: Users, value: 50000, suffix: "+", label: "Active Learners" },
  { icon: GraduationCap, value: 10000, suffix: "+", label: "Lessons Completed" },
  { icon: BookOpen, value: 2000, suffix: "+", label: "Vocabulary Words" },
  { icon: MapPin, value: 10, suffix: "", label: "Cities Explored" },
  { icon: Zap, value: 500000, suffix: "+", label: "XP Earned" },
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)
    let timer: ReturnType<typeof setInterval>

    if (target > 100) {
      const steps = 60
      const stepValue = target / steps
      let currentStep = 0
      timer = setInterval(() => {
        currentStep++
        setCount(Math.min(Math.round(stepValue * currentStep), target))
        if (currentStep >= steps) clearInterval(timer)
      }, duration / steps)
    } else {
      timer = setInterval(() => {
        start += increment
        if (start >= target) {
          setCount(target)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)
    }

    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <span ref={ref}>
      {formatNumber(count)}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  return (
    <section className="py-20 px-4 bg-light-bg dark:bg-dark-navy">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-french-blue/10 text-french-blue mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-3xl font-bold text-dark-navy dark:text-white mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

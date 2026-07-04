"use client"

import { motion } from "framer-motion"
import { Flame, Award, BookOpen, Zap, TrendingUp, Target, ArrowRight, CheckCircle2, Clock } from "lucide-react"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { cn } from "@/lib/utils"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const activityData = [
  { icon: BookOpen, text: "Completed 'French Alphabet' lesson", time: "2 hours ago", color: "text-french-blue" },
  { icon: Award, text: "Earned 'Quick Learner' badge", time: "5 hours ago", color: "text-gold" },
  { icon: Zap, text: "Mastered 10 new vocabulary words", time: "yesterday", color: "text-success" },
  { icon: Flame, text: "Achieved 7-day streak", time: "yesterday", color: "text-french-red" },
]

const weakAreas = ["Verb Conjugation", "Listening Comprehension", "Gender Agreement"]

const recommendations = [
  "Try our interactive verb conjugation drill",
  "Listen to the French Pronunciation audio series",
  "Practice with our gender matching game",
]

function CircularProgress({ value, max, size = 120, strokeWidth = 8 }: { value: number; max: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progress = (value / max) * circumference
  const center = size / 2

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle cx={center} cy={center} r={radius} fill="none" stroke="currentColor" strokeWidth={strokeWidth} className="text-gray-200 dark:text-gray-700" />
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={circumference - progress}
        strokeLinecap="round"
        className="text-french-blue"
      />
    </svg>
  )
}

export function LearnerDashboard() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-dark-navy dark:text-white">Welcome back, Alex!</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Continue your French journey</p>
        </div>
        <GlassCard className="flex items-center gap-3 px-5 py-3">
          <Flame className="w-6 h-6 text-french-red" />
          <div>
            <p className="text-lg font-bold text-dark-navy dark:text-white">7 Day Streak</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Keep going!</p>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="flex flex-col items-center justify-center text-center">
          <div className="relative mb-3">
            <CircularProgress value={1250} max={2000} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div>
                <p className="text-2xl font-bold text-dark-navy dark:text-white">1,250</p>
                <p className="text-xs text-gray-500">/ 2,000 XP</p>
              </div>
            </div>
          </div>
          <p className="text-sm font-semibold text-dark-navy dark:text-white">Total XP</p>
          <p className="text-xs text-gray-500">62.5% to next level</p>
        </GlassCard>

        <GlassCard className="flex flex-col items-center justify-center text-center">
          <div className="relative mb-3">
            <CircularProgress value={320} max={500} size={120} strokeWidth={8} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div>
                <p className="text-2xl font-bold text-french-blue">320</p>
                <p className="text-xs text-gray-500">today</p>
              </div>
            </div>
          </div>
          <p className="text-sm font-semibold text-dark-navy dark:text-white">Today&apos;s XP</p>
          <p className="text-xs text-gray-500">64% of daily goal</p>
        </GlassCard>

        <GlassCard>
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">Quick Stats</p>
          <div className="space-y-2.5">
            {[
              { label: "Lessons Completed", value: "24", icon: CheckCircle2 },
              { label: "Words Learned", value: "187", icon: BookOpen },
              { label: "Quizzes Passed", value: "12", icon: Award },
              { label: "Days Active", value: "14", icon: TrendingUp },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <stat.icon className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</span>
                </div>
                <span className="text-sm font-bold text-dark-navy dark:text-white">{stat.value}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-1">
          <h3 className="text-lg font-bold text-dark-navy dark:text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-french-blue" />
            Recent Activity
          </h3>
          <div className="space-y-4">
            {activityData.map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg bg-white/50 dark:bg-white/5", activity.color)}>
                  <activity.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-dark-navy dark:text-white">{activity.text}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-1">
          <h3 className="text-lg font-bold text-dark-navy dark:text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-french-red" />
            Weak Areas
          </h3>
          <div className="space-y-3">
            {weakAreas.map((area) => (
              <div key={area} className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-white/5">
                <span className="text-sm text-dark-navy dark:text-white">{area}</span>
                <Badge variant="red">Needs Work</Badge>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-1">
          <h3 className="text-lg font-bold text-dark-navy dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-success" />
            Recommendations
          </h3>
          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/50 dark:bg-white/5">
                <div className="p-1.5 rounded-full bg-success/20 text-success">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
                <p className="text-sm text-dark-navy dark:text-white">{rec}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={itemVariants} className="text-center">
        <button className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-french-blue to-french-red text-white font-bold text-lg shadow-lg shadow-french-blue/20 hover:shadow-xl hover:shadow-french-blue/30 hover:scale-105 transition-all duration-300">
          Continue Learning
          <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </motion.div>
  )
}

"use client"

import { motion } from "framer-motion"
import { Trophy, Award, Star, Zap, Flame, Target, BookOpen, Mic, Brain, MapPin, Lock, CheckCircle2 } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"

interface Achievement {
  icon: React.ElementType
  name: string
  description: string
  xp: number
  unlocked: boolean
  date?: string
  category: string
}

const achievements: Achievement[] = [
  { icon: BookOpen, name: "First Lesson", description: "Complete your very first lesson", xp: 100, unlocked: true, date: "2 days ago", category: "Learning" },
  { icon: Zap, name: "Quick Starter", description: "Complete 5 lessons in one day", xp: 50, unlocked: true, date: "1 day ago", category: "Learning" },
  { icon: Star, name: "Vocabulary Master", description: "Learn 50 vocabulary words", xp: 200, unlocked: true, date: "Today", category: "Vocabulary" },
  { icon: Mic, name: "Pronunciation Champion", description: "Get a perfect pronunciation score", xp: 300, unlocked: false, category: "Vocabulary" },
  { icon: Brain, name: "Grammar Hero", description: "Complete all grammar modules", xp: 500, unlocked: false, category: "Grammar" },
  { icon: MapPin, name: "France Explorer", description: "Unlock all French cities", xp: 400, unlocked: false, category: "Culture" },
  { icon: Flame, name: "Streak Master (7 Days)", description: "Maintain a 7-day learning streak", xp: 150, unlocked: true, date: "Yesterday", category: "Streaks" },
  { icon: Trophy, name: "Perfect Quiz", description: "Score 100% on any quiz", xp: 250, unlocked: false, category: "Learning" },
  { icon: Award, name: "Social Butterfly", description: "Complete all conversation role-plays", xp: 350, unlocked: false, category: "Special" },
  { icon: Target, name: "Challenge Accepted", description: "Complete 10 daily challenges", xp: 200, unlocked: false, category: "Special" },
]

const categories = ["All", "Learning", "Vocabulary", "Grammar", "Culture", "Streaks", "Special"]

const categoryIcons: Record<string, React.ElementType> = {
  Learning: BookOpen,
  Vocabulary: Star,
  Grammar: Brain,
  Culture: MapPin,
  Streaks: Flame,
  Special: Award,
}

export default function AchievementsPage() {
  const totalXP = achievements.filter((a) => a.unlocked).reduce((sum, a) => sum + a.xp, 0)
  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <>
      <section className="py-24 px-4 bg-dark-navy relative overflow-hidden">
        <div className="absolute inset-0 flag-gradient opacity-5" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <SectionTitle title="Achievements" subtitle="Badges and rewards earned on your French journey" light />
          <div className="flex items-center justify-center gap-8 text-white">
            <div className="text-center">
              <p className="text-3xl font-bold">{totalXP.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Total XP Earned</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">{unlockedCount}/{achievements.length}</p>
              <p className="text-sm text-gray-400">Achievements Unlocked</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white dark:bg-dark-navy">
        <div className="max-w-6xl mx-auto">
          {categories.slice(1).map((cat) => {
            const catAchievements = achievements.filter((a) => a.category === cat)
            const CatIcon = categoryIcons[cat]
            return (
              <div key={cat} className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-french-blue/10 text-french-blue">
                    <CatIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-dark-navy dark:text-white">{cat}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {catAchievements.map((ach, i) => {
                    const Icon = ach.icon
                    return (
                      <motion.div
                        key={ach.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <GlassCard className={`relative ${!ach.unlocked ? "opacity-60" : ""}`}>
                          {!ach.unlocked && (
                            <div className="absolute top-3 right-3">
                              <Lock className="w-4 h-4 text-gray-400" />
                            </div>
                          )}
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`p-2.5 rounded-xl ${
                              ach.unlocked ? "bg-gold/20 text-gold" : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                            }`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-sm text-dark-navy dark:text-white">{ach.name}</h4>
                              {ach.unlocked && ach.date && (
                                <p className="text-xs text-success flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" />
                                  {ach.date}
                                </p>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{ach.description}</p>
                          <Badge variant={ach.unlocked ? "gold" : "default"}>+{ach.xp} XP</Badge>
                        </GlassCard>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}

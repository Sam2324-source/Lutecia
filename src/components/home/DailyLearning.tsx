"use client"

import { motion } from "framer-motion"
import { BookOpen, MessageSquare, Lightbulb, Target, Play, ArrowRight } from "lucide-react"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"

const cards = [
  {
    icon: BookOpen,
    title: "Word of the Day",
    french: "Bonjour",
    english: "Hello",
    badge: "New",
    badgeVariant: "blue" as const,
    action: (
      <button className="flex items-center gap-2 text-sm text-french-blue hover:text-french-blue/80 transition-colors font-medium">
        <Play className="w-4 h-4" />
        Listen
      </button>
    ),
  },
  {
    icon: MessageSquare,
    title: "Phrase of the Day",
    french: "Comment allez-vous ?",
    english: "How are you?",
    badge: "Popular",
    badgeVariant: "red" as const,
    action: (
      <button className="flex items-center gap-2 text-sm text-french-blue hover:text-french-blue/80 transition-colors font-medium">
        <Play className="w-4 h-4" />
        Listen
      </button>
    ),
  },
  {
    icon: Lightbulb,
    title: "Grammar Tip",
    french: "Être - Je suis, Tu es, Il/Elle est",
    english: "To be - I am, You are, He/She is",
    badge: "Essential",
    badgeVariant: "gold" as const,
    action: null,
  },
  {
    icon: Target,
    title: "Daily Challenge",
    french: "Introduce yourself in French",
    english: "10 XP · 5 min",
    badge: "Bonus",
    badgeVariant: "success" as const,
    action: (
      <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-french-blue text-white text-sm font-medium hover:bg-french-blue/90 transition-all">
        Start
        <ArrowRight className="w-4 h-4" />
      </button>
    ),
  },
]

export function DailyLearning() {
  return (
    <section className="py-20 px-4 bg-white dark:bg-dark-navy">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-french-blue/10 text-french-blue">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold text-dark-navy dark:text-white">{card.title}</h3>
                    </div>
                    <Badge variant={card.badgeVariant}>{card.badge}</Badge>
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-bold text-dark-navy dark:text-white mb-1">{card.french}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{card.english}</p>
                  </div>
                  {card.action && <div className="mt-auto">{card.action}</div>}
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

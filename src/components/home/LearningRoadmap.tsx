"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Languages, Users, BookOpen, Globe } from "lucide-react"

interface Stage {
  icon: React.ElementType
  number: number
  title: string
  description: string
  topics: string[]
  completed: boolean
}

const stages: Stage[] = [
  {
    icon: Languages,
    number: 1,
    title: "Foundations",
    description: "Master the basics of French language",
    topics: ["Alphabet", "Greetings", "Numbers"],
    completed: false,
  },
  {
    icon: Users,
    number: 2,
    title: "Vocabulary",
    description: "Build your essential word bank",
    topics: ["Family", "Colors", "Food", "Travel"],
    completed: false,
  },
  {
    icon: BookOpen,
    number: 3,
    title: "Grammar",
    description: "Understand French sentence structure",
    topics: ["Être", "Avoir", "Present Tense"],
    completed: false,
  },
  {
    icon: Globe,
    number: 4,
    title: "Culture",
    description: "Explore French-speaking world",
    topics: ["France", "Festivals", "Cuisine"],
    completed: false,
  },
]

export function LearningRoadmap() {
  return (
    <section className="py-20 px-4 bg-white dark:bg-dark-navy">
      <div className="max-w-3xl mx-auto">
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
          <div className="space-y-12">
            {stages.map((stage, i) => {
              const Icon = stage.icon
              return (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative pl-20"
                >
                  <div className="absolute left-4 top-1">
                    {stage.completed ? (
                      <CheckCircle2 className="w-8 h-8 text-success" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-french-blue/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-french-blue">{stage.number}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 rounded-2xl bg-light-bg dark:bg-dark-navy/50 border border-gray-100 dark:border-gray-800 hover:border-french-blue/20 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-french-blue/10 text-french-blue">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold text-dark-navy dark:text-white">{stage.title}</h3>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 mb-3">{stage.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {stage.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-french-blue/10 text-french-blue"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

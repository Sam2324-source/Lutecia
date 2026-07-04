"use client"

import { motion } from "framer-motion"
import {
  Play,
  Headphones,
  HelpCircle,
  Gamepad2,
  BookOpen,
  Mic,
  CheckCircle2,
} from "lucide-react"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import type { Lesson } from "@/data/courses"

interface LessonCardProps {
  lesson: Lesson
  index?: number
}

const typeIcons = {
  video: Play,
  audio: Headphones,
  quiz: HelpCircle,
  game: Gamepad2,
  reading: BookOpen,
  speaking: Mic,
}

export function LessonCard({ lesson, index = 0 }: LessonCardProps) {
  const Icon = typeIcons[lesson.type]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <GlassCard className="flex items-center gap-4 p-4" hover>
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-french-blue/10 text-french-blue shrink-0">
          <Icon className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-dark-navy dark:text-white truncate">
            {lesson.title}
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {lesson.description}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Badge variant="blue">{lesson.duration}</Badge>
          <span className="text-sm font-medium text-gold">{lesson.xp} XP</span>
          {lesson.completed && (
            <CheckCircle2 className="w-5 h-5 text-success" />
          )}
        </div>
      </GlassCard>
    </motion.div>
  )
}

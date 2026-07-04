"use client"

import { motion } from "framer-motion"
import { Bot, Gamepad2, Globe, Mic, Brain, BarChart3, Users, BookOpen, Zap, MapPin } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"

const features = [
  { icon: Bot, title: "AI-Powered Learning", description: "Personalized lessons adapted to your pace and skill level" },
  { icon: Gamepad2, title: "Gamification", description: "Earn XP, badges, and compete on leaderboards" },
  { icon: Globe, title: "Cultural Immersion", description: "Explore French cities, landmarks, and traditions" },
  { icon: Mic, title: "Pronunciation Coach", description: "AI-powered speech recognition and feedback" },
  { icon: Brain, title: "Interactive Exercises", description: "Flashcards, games, quizzes, and more" },
  { icon: BarChart3, title: "Progress Tracking", description: "Detailed analytics and personalized recommendations" },
]

const team = [
  { name: "Dr. Marie Dubois", role: "Lead Linguist", initials: "MD" },
  { name: "Jean-Pierre Lacroix", role: "Curriculum Director", initials: "JL" },
  { name: "Sophie Martin", role: "AI Engineer", initials: "SM" },
  { name: "Lucas Bernard", role: "UX Designer", initials: "LB" },
]

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function About() {
  return (
    <>
      <section className="py-24 px-4 bg-dark-navy relative overflow-hidden">
        <div className="absolute inset-0 flag-gradient opacity-5" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <SectionTitle title="About Lutetia" subtitle="The future of French language learning" light />
          <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            Lutetia is an AI-powered interactive French learning ecosystem designed to prepare learners
            for the DELF A1 examination. Combining cutting-edge technology with proven pedagogical methods,
            we make learning French enjoyable, addictive, and highly effective.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 bg-white dark:bg-dark-navy">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Why Lutetia?" subtitle="What makes us different" />
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((f) => (
              <motion.div key={f.title} variants={item}>
                <GlassCard className="h-full">
                  <div className="w-12 h-12 rounded-xl bg-french-blue/10 flex items-center justify-center text-french-blue mb-4">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-dark-navy dark:text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{f.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 bg-light-bg dark:bg-dark-navy">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Our Impact" subtitle="Lutetia by the numbers" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Users, value: "50K+", label: "Active Learners" },
              { icon: BookOpen, value: "10K+", label: "Lessons Completed" },
              { icon: Zap, value: "500K+", label: "XP Earned" },
              { icon: MapPin, value: "10", label: "Cities Explored" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <GlassCard className="text-center">
                  <stat.icon className="w-8 h-8 text-french-blue mx-auto mb-3" />
                  <p className="text-3xl font-bold text-dark-navy dark:text-white mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white dark:bg-dark-navy">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Meet the Team" subtitle="The people behind Lutetia" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <GlassCard className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-french-blue to-french-red flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold text-white">{member.initials}</span>
                  </div>
                  <h3 className="font-semibold text-dark-navy dark:text-white">{member.name}</h3>
                  <p className="text-sm text-gray-500">{member.role}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Headphones, Play, BookOpen, Languages, Mic, ChevronDown, Volume2 } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { pronunciationScenarios } from "@/data/courses"
import { cn } from "@/lib/utils"

type TabKey = "transcript" | "translation" | "vocabulary"

function ScenarioCard({
  scenario,
  index,
}: {
  scenario: typeof pronunciationScenarios[number]
  index: number
}) {
  const [activeTab, setActiveTab] = useState<TabKey>("transcript")
  const [isPlaying, setIsPlaying] = useState(false)
  const [showPractice, setShowPractice] = useState(false)
  const [practiceText, setPracticeText] = useState("")
  const [showTranscript, setShowTranscript] = useState(false)

  const handlePlay = () => {
    setIsPlaying(true)
    setTimeout(() => setIsPlaying(false), 2000)
  }

  const tabs: { key: TabKey; label: string; icon: typeof BookOpen }[] = [
    { key: "transcript", label: "Transcript", icon: BookOpen },
    { key: "translation", label: "Translation", icon: Languages },
    { key: "vocabulary", label: "Vocabulary", icon: BookOpen },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <GlassCard>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-dark-navy dark:text-white mb-1">
              {scenario.title}
            </h3>
            <Badge variant="blue">{scenario.location}</Badge>
          </div>
          <button
            onClick={handlePlay}
            disabled={isPlaying}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
              isPlaying
                ? "bg-success/20 text-success border border-success/30 animate-pulse"
                : "bg-french-blue/10 text-french-blue border border-french-blue/20 hover:bg-french-blue/20"
            )}
          >
            {isPlaying ? (
              <>
                <Volume2 className="w-4 h-4 animate-pulse" />
                Playing...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Play
              </>
            )}
          </button>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 italic">
          {scenario.context}
        </p>

        <div className="flex gap-1 mb-4 border-b border-white/10">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-b-2 transition-all",
                  activeTab === tab.key
                    ? "border-french-blue text-french-blue"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="min-h-[80px]"
          >
            {activeTab === "transcript" && (
              <p className="text-dark-navy dark:text-white leading-relaxed">
                {scenario.transcript}
              </p>
            )}
            {activeTab === "translation" && (
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {scenario.translation}
              </p>
            )}
            {activeTab === "vocabulary" && (
              <div className="space-y-1">
                {scenario.vocabulary.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/50 dark:bg-white/5"
                  >
                    <span className="font-medium text-dark-navy dark:text-white">{item.french}</span>
                    <span className="text-gray-500 dark:text-gray-400 text-sm">{item.english}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 pt-4 border-t border-white/10">
          <button
            onClick={() => setShowPractice(!showPractice)}
            className="flex items-center gap-2 text-sm font-medium text-french-blue hover:text-french-blue/80 transition-colors"
          >
            <Mic className="w-4 h-4" />
            Practice Speaking
            <motion.span
              animate={{ rotate: showPractice ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </button>
          <AnimatePresence>
            {showPractice && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <textarea
                  value={practiceText}
                  onChange={(e) => setPracticeText(e.target.value)}
                  placeholder="Try reading the French transcript aloud and type what you said..."
                  className="mt-3 w-full min-h-[100px] p-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 text-dark-navy dark:text-white placeholder:text-gray-400 resize-none focus:outline-none focus:border-french-blue/50 transition-colors"
                />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-400">
                    {practiceText.length} characters
                  </span>
                  <button className="px-4 py-1.5 rounded-xl bg-french-blue text-white text-sm font-medium hover:bg-french-blue/90 transition-all">
                    Submit Practice
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </GlassCard>
    </motion.div>
  )
}

export default function PronunciationLabPage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-french-blue/5 via-transparent to-french-red/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-french-blue/10 text-french-blue text-sm font-medium mb-6 border border-french-blue/20">
              <Headphones className="w-4 h-4" />
              Practice & Listen
            </div>
            <SectionTitle
              title="Pronunciation Lab"
              subtitle="Practice French pronunciation with native speakers"
            />
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 leading-relaxed">
              Listen to authentic French conversations, practice your pronunciation,
              and build confidence speaking in real-life situations. Each scenario
              includes a transcript, translation, and key vocabulary.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-6">
        {pronunciationScenarios.map((scenario, index) => (
          <ScenarioCard key={scenario.title} scenario={scenario} index={index} />
        ))}
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="text-center py-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-french-blue/20 to-french-red/20 mb-4">
              <Mic className="w-8 h-8 text-french-blue" />
            </div>
            <h3 className="text-2xl font-bold text-dark-navy dark:text-white mb-2">
              Ready to practice?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-lg mx-auto">
              Try reading each scenario aloud, record yourself, and compare with
              the native transcript. Repetition is key to mastering pronunciation.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Badge variant="blue">Listen first</Badge>
              <Badge variant="success">Repeat aloud</Badge>
              <Badge variant="gold">Record yourself</Badge>
              <Badge variant="red">Compare & improve</Badge>
            </div>
          </GlassCard>
        </motion.div>
      </section>
    </div>
  )
}

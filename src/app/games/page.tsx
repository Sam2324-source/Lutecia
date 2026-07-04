"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shuffle, Puzzle, Languages, Search, Gamepad2 } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { cn } from "@/lib/utils"
import { FlashcardGame } from "@/components/games/FlashcardGame"
import { MemoryGame } from "@/components/games/MemoryGame"
import { Hangman } from "@/components/games/Hangman"
import { WordSearch } from "@/components/games/WordSearch"

const TABS = [
  {
    id: "flashcards",
    label: "Flashcards",
    icon: Languages,
    description: "Flip cards to learn French vocabulary",
    component: FlashcardGame,
  },
  {
    id: "memory",
    label: "Memory Match",
    icon: Shuffle,
    description: "Match French and English word pairs",
    component: MemoryGame,
  },
  {
    id: "hangman",
    label: "Hangman",
    icon: Gamepad2,
    description: "Guess the French word letter by letter",
    component: Hangman,
  },
  {
    id: "wordsearch",
    label: "Word Search",
    icon: Search,
    description: "Find hidden French words in the grid",
    component: WordSearch,
  },
] as const

type TabId = (typeof TABS)[number]["id"]

export default function GamesPage() {
  const [activeTab, setActiveTab] = useState<TabId>("flashcards")

  const active = TABS.find((t) => t.id === activeTab)!

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Learning Games"
          subtitle="Make learning fun with interactive games"
        />

        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all",
                  isActive
                    ? "bg-french-blue text-white shadow-lg shadow-french-blue/20"
                    : "glass hover:bg-french-blue/10 text-gray-600 dark:text-gray-300"
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-10">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <GlassCard
                key={tab.id}
                hover={!isActive}
                className={cn(
                  "cursor-pointer text-center",
                  isActive && "ring-2 ring-gold ring-offset-2 ring-offset-background"
                )}
                onClick={() => setActiveTab(tab.id)}
              >
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      isActive
                        ? "bg-gold/20 text-gold"
                        : "bg-french-blue/10 text-french-blue"
                    )}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-dark-navy dark:text-white">{tab.label}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">
                    {tab.description}
                  </p>
                  {isActive && (
                    <Badge variant="gold" className="mt-1">
                      Playing
                    </Badge>
                  )}
                </div>
              </GlassCard>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <GlassCard className="max-w-2xl mx-auto">
              <active.component />
            </GlassCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Shuffle, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

const VOCABULARY = [
  { french: "Bonjour", english: "Hello" },
  { french: "Merci", english: "Thank you" },
  { french: "Au revoir", english: "Goodbye" },
  { french: "S'il vous plaît", english: "Please" },
  { french: "Oui", english: "Yes" },
  { french: "Non", english: "No" },
  { french: "L'eau", english: "Water" },
  { french: "Le pain", english: "Bread" },
  { french: "La famille", english: "Family" },
  { french: "L'école", english: "School" },
]

export function FlashcardGame() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [direction, setDirection] = useState(0)
  const [cards, setCards] = useState(VOCABULARY)

  const current = cards[currentIndex]

  const flip = () => setIsFlipped((prev) => !prev)

  const goNext = () => {
    if (currentIndex < cards.length - 1) {
      setDirection(1)
      setIsFlipped(false)
      setCurrentIndex((prev) => prev + 1)
    }
  }

  const goPrev = () => {
    if (currentIndex > 0) {
      setDirection(-1)
      setIsFlipped(false)
      setCurrentIndex((prev) => prev - 1)
    }
  }

  const shuffle = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5)
    setCards(shuffled)
    setCurrentIndex(0)
    setIsFlipped(false)
  }

  const reset = () => {
    setCards(VOCABULARY)
    setCurrentIndex(0)
    setIsFlipped(false)
  }

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="flex items-center gap-3">
        <span className="text-lg font-semibold text-dark-navy dark:text-white">
          {currentIndex + 1} / {cards.length}
        </span>
      </div>

      <div className="relative w-80 h-56 cursor-pointer perspective-1000" onClick={flip}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex + (isFlipped ? "-flipped" : "")}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{ perspective: "1000px" }}
          >
            <motion.div
              className="relative w-full h-full"
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className={cn(
                  "absolute inset-0 rounded-2xl p-6 flex flex-col items-center justify-center backface-hidden",
                  "glass border-2 border-french-blue/20 shadow-lg"
                )}
              >
                <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl flag-gradient" />
                <span className="text-3xl font-bold text-dark-navy dark:text-white mb-2">
                  {current.french}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">French</span>
              </div>

              <div
                className={cn(
                  "absolute inset-0 rounded-2xl p-6 flex flex-col items-center justify-center backface-hidden",
                  "glass border-2 border-gold/20 shadow-lg",
                  "bg-gradient-to-br from-gold/5 to-gold/10"
                )}
                style={{ transform: "rotateY(180deg)" }}
              >
                <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl bg-gold" />
                <span className="text-3xl font-bold text-dark-navy dark:text-white mb-2">
                  {current.english}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">English</span>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="p-2 rounded-full glass hover:bg-french-blue/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-dark-navy dark:text-white" />
        </button>
        <button
          onClick={flip}
          className="px-6 py-2 rounded-full font-semibold text-white bg-french-blue hover:bg-french-blue/90 transition-colors"
        >
          Flip
        </button>
        <button
          onClick={goNext}
          disabled={currentIndex === cards.length - 1}
          className="p-2 rounded-full glass hover:bg-french-blue/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-dark-navy dark:text-white" />
        </button>
      </div>

      <div className="flex gap-3">
        <button
          onClick={shuffle}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass hover:bg-french-blue/10 transition-colors"
        >
          <Shuffle className="w-4 h-4" />
          Shuffle
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass hover:bg-french-blue/10 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
      </div>

      <div className="flex gap-1.5">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrentIndex(i); setIsFlipped(false) }}
            className={cn(
              "w-2.5 h-2.5 rounded-full transition-all",
              i === currentIndex
                ? "bg-french-blue scale-125"
                : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400"
            )}
          />
        ))}
      </div>
    </div>
  )
}

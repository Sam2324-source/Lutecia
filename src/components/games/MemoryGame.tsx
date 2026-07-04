"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, Timer, Move } from "lucide-react"
import { cn } from "@/lib/utils"

const WORD_PAIRS = [
  { french: "Bonjour", english: "Hello" },
  { french: "Merci", english: "Thanks" },
  { french: "Oui", english: "Yes" },
  { french: "Non", english: "No" },
  { french: "Chat", english: "Cat" },
  { french: "Chien", english: "Dog" },
  { french: "Soleil", english: "Sun" },
  { french: "Lune", english: "Moon" },
]

type Card = {
  id: string
  text: string
  pairId: number
  type: "french" | "english"
  flipped: boolean
  matched: boolean
}

function createCards(): Card[] {
  const cards: Card[] = []
  WORD_PAIRS.forEach((pair, idx) => {
    cards.push({
      id: `fr-${idx}`,
      text: pair.french,
      pairId: idx,
      type: "french",
      flipped: false,
      matched: false,
    })
    cards.push({
      id: `en-${idx}`,
      text: pair.english,
      pairId: idx,
      type: "english",
      flipped: false,
      matched: false,
    })
  })
  return cards.sort(() => Math.random() - 0.5)
}

export function MemoryGame() {
  const [cards, setCards] = useState<Card[]>(createCards)
  const [flippedIds, setFlippedIds] = useState<string[]>([])
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [isRunning])

  const totalPairs = WORD_PAIRS.length
  const won = matches === totalPairs

  const handleCardClick = useCallback(
    (cardId: string) => {
      if (flippedIds.length >= 2) return
      const card = cards.find((c) => c.id === cardId)
      if (!card || card.flipped || card.matched) return

      if (!isRunning) setIsRunning(true)

      const newCards = cards.map((c) => (c.id === cardId ? { ...c, flipped: true } : c))
      setCards(newCards)

      const newFlipped = [...flippedIds, cardId]
      setFlippedIds(newFlipped)

      if (newFlipped.length === 2) {
        setMoves((m) => m + 1)
        const [firstId, secondId] = newFlipped
        const first = newCards.find((c) => c.id === firstId)!
        const second = newCards.find((c) => c.id === secondId)!

        if (first.pairId === second.pairId && first.type !== second.type) {
          setTimeout(() => {
            setCards((prev) =>
              prev.map((c) =>
                c.id === firstId || c.id === secondId ? { ...c, matched: true } : c
              )
            )
            setMatches((m) => m + 1)
            setFlippedIds([])
          }, 500)
        } else {
          setTimeout(() => {
            setCards((prev) =>
              prev.map((c) =>
                c.id === firstId || c.id === secondId ? { ...c, flipped: false } : c
              )
            )
            setFlippedIds([])
          }, 800)
        }
      }
    },
    [cards, flippedIds, isRunning]
  )

  const newGame = () => {
    setCards(createCards())
    setFlippedIds([])
    setMoves(0)
    setMatches(0)
    setSeconds(0)
    setIsRunning(false)
  }

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm font-medium text-dark-navy dark:text-white">
          <Timer className="w-4 h-4 text-french-blue" />
          {formatTime(seconds)}
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-dark-navy dark:text-white">
          <Move className="w-4 h-4 text-french-blue" />
          {moves} moves
        </div>
        <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {matches}/{totalPairs} matched
        </div>
      </div>

      <AnimatePresence mode="wait">
        {won ? (
          <motion.div
            key="won"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-4 py-8"
          >
            <div className="text-5xl">🎉</div>
            <h3 className="text-2xl font-bold text-dark-navy dark:text-white">Congratulations!</h3>
            <p className="text-gray-600 dark:text-gray-400">
              You matched all pairs in {moves} moves and {formatTime(seconds)}!
            </p>
            <button
              onClick={newGame}
              className="flex items-center gap-2 px-6 py-2 rounded-full font-semibold text-white bg-french-blue hover:bg-french-blue/90 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              New Game
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-4 gap-3"
          >
            {cards.map((card) => (
              <motion.button
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={cn(
                  "w-20 h-20 md:w-24 md:h-24 rounded-xl font-semibold text-sm transition-all duration-300",
                  "flex items-center justify-center",
                  card.matched
                    ? "bg-success/20 border-2 border-success/30 text-success cursor-default"
                    : card.flipped
                      ? card.type === "french"
                        ? "bg-french-blue/10 border-2 border-french-blue/30 text-dark-navy dark:text-white"
                        : "bg-gold/10 border-2 border-gold/30 text-dark-navy dark:text-white"
                      : "glass border-2 border-white/10 hover:border-french-blue/30 cursor-pointer"
                )}
                whileHover={!card.matched && !card.flipped ? { scale: 1.05 } : {}}
                whileTap={!card.matched && !card.flipped ? { scale: 0.95 } : {}}
              >
                <AnimatePresence mode="wait">
                  {card.flipped || card.matched ? (
                    <motion.span
                      key="text"
                      initial={{ rotateY: 90, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      exit={{ rotateY: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-center leading-tight"
                    >
                      {card.text}
                    </motion.span>
                  ) : (
                    <motion.span
                      key="?"
                      initial={{ rotateY: 90, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      className="text-2xl text-gray-400 dark:text-gray-500"
                    >
                      ?
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {!won && (
        <button
          onClick={newGame}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass hover:bg-french-blue/10 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          New Game
        </button>
      )}
    </div>
  )
}

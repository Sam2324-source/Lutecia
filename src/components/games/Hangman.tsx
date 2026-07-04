"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, Lightbulb, Skull } from "lucide-react"
import { cn } from "@/lib/utils"

const WORDS = [
  { word: "BONJOUR", hint: "Hello / Good day" },
  { word: "MERCI", hint: "Thank you" },
  { word: "ECOLE", hint: "School" },
  { word: "FAMILLE", hint: "Family" },
  { word: "CHAT", hint: "Cat" },
  { word: "SOLEIL", hint: "Sun" },
  { word: "MANGER", hint: "To eat" },
  { word: "VOYAGE", hint: "Trip / Travel" },
]

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")

const DIFFICULTY = { Easy: 6, Medium: 8, Hard: 10 } as const
type Difficulty = keyof typeof DIFFICULTY

function HangmanSVG({ stage }: { stage: number }) {
  const parts = stage >= 10
  const base = "stroke-dark-navy dark:stroke-white stroke-2 fill-none"

  return (
    <svg viewBox="0 0 200 250" className="w-40 h-48 md:w-48 md:h-56 mx-auto">
      <line x1="20" y1="240" x2="180" y2="240" className={base} />
      <line x1="40" y1="240" x2="40" y2="20" className={base} />
      <line x1="40" y1="20" x2="120" y2="20" className={base} />
      <line x1="120" y1="20" x2="120" y2="50" className={base} />
      {stage >= 1 && <circle cx="120" cy="70" r="20" className={base} />}
      {stage >= 2 && <line x1="120" y1="90" x2="120" y2="150" className={base} />}
      {stage >= 3 && <line x1="120" y1="105" x2="90" y2="130" className={base} />}
      {stage >= 4 && <line x1="120" y1="105" x2="150" y2="130" className={base} />}
      {stage >= 5 && <line x1="120" y1="150" x2="95" y2="195" className={base} />}
      {stage >= 6 && <line x1="120" y1="150" x2="145" y2="195" className={base} />}
      {stage >= 7 && <line x1="100" y1="55" x2="115" y2="60" className={cn(base, "stroke-french-red")} />}
      {stage >= 8 && <line x1="125" y1="55" x2="140" y2="60" className={cn(base, "stroke-french-red")} />}
      {stage >= 9 && <line x1="113" y1="75" x2="127" y2="75" className={cn(base, "stroke-french-red")} />}
    </svg>
  )
}

export function Hangman() {
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium")
  const maxGuesses = DIFFICULTY[difficulty]

  const pickWord = useCallback(() => WORDS[Math.floor(Math.random() * WORDS.length)], [])

  const [current, setCurrent] = useState(pickWord)
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set())
  const [showHint, setShowHint] = useState(false)

  const wrongGuesses = guessedLetters.size - current.word.split("").filter((l) => guessedLetters.has(l)).length
  const display = current.word.split("").map((l) => (guessedLetters.has(l) ? l : "_"))
  const won = display.every((l) => l !== "_")
  const lost = wrongGuesses >= maxGuesses

  const handleLetter = (letter: string) => {
    if (won || lost) return
    setGuessedLetters((prev) => new Set(prev).add(letter))
  }

  const newGame = () => {
    setCurrent(pickWord())
    setGuessedLetters(new Set())
    setShowHint(false)
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="flex items-center gap-4">
        {(["Easy", "Medium", "Hard"] as const).map((d) => (
          <button
            key={d}
            onClick={() => { setDifficulty(d); newGame() }}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
              difficulty === d
                ? "bg-french-blue text-white"
                : "glass hover:bg-french-blue/10"
            )}
          >
            {d}
          </button>
        ))}
      </div>

      <HangmanSVG stage={lost ? 10 : wrongGuesses} />

      <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
        <Skull className="w-4 h-4 text-french-red" />
        Wrong: {wrongGuesses}/{maxGuesses}
      </div>

      <AnimatePresence mode="wait">
        {won || lost ? (
          <motion.div
            key="result"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={cn(
              "text-2xl font-bold",
              won ? "text-success" : "text-french-red"
            )}
          >
            {won ? "You Win!" : `Game Over! The word was ${current.word}`}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex gap-2 flex-wrap justify-center">
        {display.map((l, i) => (
          <span
            key={i}
            className={cn(
              "w-8 h-10 md:w-10 md:h-12 flex items-center justify-center text-xl md:text-2xl font-bold rounded-lg",
              "border-b-4",
              l !== "_"
                ? "border-success text-success bg-success/10"
                : "border-gray-300 dark:border-gray-600 text-dark-navy dark:text-white"
            )}
          >
            {l}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-1.5 max-w-md">
        {LETTERS.map((letter) => {
          const used = guessedLetters.has(letter)
          const isCorrect = current.word.includes(letter)
          return (
            <button
              key={letter}
              onClick={() => handleLetter(letter)}
              disabled={used || won || lost}
              className={cn(
                "w-8 h-8 md:w-9 md:h-9 rounded-lg text-sm font-semibold transition-all",
                used && isCorrect && "bg-success/20 text-success border border-success/30",
                used && !isCorrect && "bg-french-red/10 text-french-red/50 line-through",
                !used && "glass hover:bg-french-blue/10 text-dark-navy dark:text-white border border-white/10",
                (won || lost) && "cursor-default"
              )}
            >
              {letter}
            </button>
          )
        })}
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setShowHint((h) => !h)}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass hover:bg-gold/10 transition-colors"
        >
          <Lightbulb className="w-4 h-4 text-gold" />
          {showHint ? current.hint : "Show Hint"}
        </button>
        <button
          onClick={newGame}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass hover:bg-french-blue/10 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          New Game
        </button>
      </div>
    </div>
  )
}

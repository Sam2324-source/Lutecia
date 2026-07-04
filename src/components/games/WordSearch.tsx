"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { RotateCcw, Timer, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

const TARGET_WORDS = ["BONJOUR", "MERCI", "ECOLE", "CHAT", "SOLEIL"]

type PlacedWord = {
  word: string
  row: number
  col: number
  horizontal: boolean
}

function createGrid(): { grid: string[][]; placed: PlacedWord[] } {
  const size = 10
  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(""))
  const placed: PlacedWord[] = []

  const canPlace = (word: string, row: number, col: number, horizontal: boolean): boolean => {
    const len = word.length
    for (let i = 0; i < len; i++) {
      const r = horizontal ? row : row + i
      const c = horizontal ? col + i : col
      if (r >= size || c >= size) return false
      if (grid[r][c] !== "" && grid[r][c] !== word[i]) return false
    }
    return true
  }

  const placeWord = (word: string): boolean => {
    const len = word.length
    for (let attempt = 0; attempt < 200; attempt++) {
      const horizontal = Math.random() > 0.5
      const row = horizontal
        ? Math.floor(Math.random() * size)
        : Math.floor(Math.random() * (size - len))
      const col = horizontal
        ? Math.floor(Math.random() * (size - len))
        : Math.floor(Math.random() * size)

      if (canPlace(word, row, col, horizontal)) {
        for (let i = 0; i < len; i++) {
          const r = horizontal ? row : row + i
          const c = horizontal ? col + i : col
          grid[r][c] = word[i]
        }
        placed.push({ word, row, col, horizontal })
        return true
      }
    }
    return false
  }

  const sorted = [...TARGET_WORDS].sort((a, b) => b.length - a.length)
  sorted.forEach((w) => placeWord(w))

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === "") {
        grid[r][c] = String.fromCharCode(65 + Math.floor(Math.random() * 26))
      }
    }
  }

  return { grid, placed }
}

export function WordSearch() {
  const [{ grid, placed }, setGridState] = useState(createGrid)
  const [found, setFound] = useState<Set<string>>(new Set())
  const [selected, setSelected] = useState<[number, number][]>([])
  const [isSelecting, setIsSelecting] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [isRunning])

  const getWordFromSelection = useCallback(
    (cells: [number, number][]): string => {
      return cells.map(([r, c]) => grid[r][c]).join("")
    },
    [grid]
  )

  const checkSelection = useCallback(
    (cells: [number, number][]) => {
      const word = getWordFromSelection(cells)
      const reversed = word.split("").reverse().join("")
      const match = placed.find(
        (p) => (p.word === word || p.word === reversed) && !found.has(p.word)
      )
      if (match) {
        setFound((prev) => new Set(prev).add(match.word))
        if (!isRunning) setIsRunning(true)
      }
      setSelected([])
    },
    [getWordFromSelection, placed, found, isRunning]
  )

  const handleCellDown = (row: number, col: number) => {
    if (!isRunning) setIsRunning(true)
    setIsSelecting(true)
    setSelected([[row, col]])
  }

  const handleCellEnter = (row: number, col: number) => {
    if (!isSelecting || selected.length === 0) return
    const [startR, startC] = selected[0]
    const dr = row - startR
    const dc = col - startC

    if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return
    if (dr === 0 && dc === 0) return

    const stepR = dr === 0 ? 0 : dr > 0 ? 1 : -1
    const stepC = dc === 0 ? 0 : dc > 0 ? 1 : -1
    const steps = Math.max(Math.abs(dr), Math.abs(dc))

    const cells: [number, number][] = []
    for (let i = 0; i <= steps; i++) {
      cells.push([startR + i * stepR, startC + i * stepC])
    }
    setSelected(cells)
  }

  const handleCellUp = () => {
    setIsSelecting(false)
    if (selected.length >= 2) {
      checkSelection(selected)
    } else {
      setSelected([])
    }
  }

  const newPuzzle = () => {
    setGridState(createGrid())
    setFound(new Set())
    setSelected([])
    setSeconds(0)
    setIsRunning(false)
  }

  const allFound = found.size === placed.length
  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`
  }

  const isHighlighted = (r: number, c: number) => {
    return selected.some(([sr, sc]) => sr === r && sc === c)
  }

  const isFoundCell = (r: number, c: number) => {
    for (const p of placed) {
      if (!found.has(p.word)) continue
      const len = p.word.length
      for (let i = 0; i < len; i++) {
        const wr = p.horizontal ? p.row : p.row + i
        const wc = p.horizontal ? p.col + i : p.col
        if (wr === r && wc === c) return true
      }
    }
    return false
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm font-medium text-dark-navy dark:text-white">
          <Timer className="w-4 h-4 text-french-blue" />
          {formatTime(seconds)}
        </div>
        <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {found.size}/{placed.length} found
        </div>
      </div>

      <div
        className="grid grid-cols-10 gap-1 select-none"
        onMouseUp={handleCellUp}
        onMouseLeave={() => { if (isSelecting) handleCellUp() }}
      >
        {grid.map((row, r) =>
          row.map((letter, c) => (
            <div
              key={`${r}-${c}`}
              onMouseDown={() => handleCellDown(r, c)}
              onMouseEnter={() => handleCellEnter(r, c)}
              className={cn(
                "w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-sm md:text-base font-bold rounded cursor-pointer transition-colors select-none",
                isFoundCell(r, c) && "bg-success/30 text-success border border-success/40",
                isHighlighted(r, c) && !isFoundCell(r, c) && "bg-french-blue/20 text-french-blue border border-french-blue/40",
                !isFoundCell(r, c) && !isHighlighted(r, c) && "glass hover:bg-white/20 text-dark-navy dark:text-white"
              )}
            >
              {letter}
            </div>
          ))
        )}
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {placed.map((p) => (
          <div
            key={p.word}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all",
              found.has(p.word)
                ? "bg-success/20 text-success border border-success/30"
                : "glass border border-white/10 text-dark-navy dark:text-white"
            )}
          >
            {found.has(p.word) && <CheckCircle2 className="w-4 h-4" />}
            {p.word}
          </div>
        ))}
      </div>

      {allFound && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-xl font-bold text-success"
        >
          All words found in {formatTime(seconds)}!
        </motion.div>
      )}

      <button
        onClick={newPuzzle}
        className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass hover:bg-french-blue/10 transition-colors"
      >
        <RotateCcw className="w-4 h-4" />
        New Puzzle
      </button>
    </div>
  )
}

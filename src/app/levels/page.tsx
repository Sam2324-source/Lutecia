import { CheckCircle2, Zap, Trophy, Star, Award, Flame } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { cn } from "@/lib/utils"

const levels = [
  { level: 1, name: "Beginner", minXp: 0, maxXp: 500, icon: Star },
  { level: 2, name: "Explorer", minXp: 501, maxXp: 1500, icon: Flame },
  { level: 3, name: "Apprentice", minXp: 1501, maxXp: 3000, icon: Zap },
  { level: 4, name: "Scholar", minXp: 3001, maxXp: 5000, icon: Award },
  { level: 5, name: "Champion", minXp: 5001, maxXp: Infinity, icon: Trophy },
]

const currentXp = 1250

function getCurrentLevel(xp: number) {
  for (let i = levels.length - 1; i >= 0; i--) {
    if (xp >= levels[i].minXp) return levels[i]
  }
  return levels[0]
}

function getNextLevel(xp: number) {
  const current = getCurrentLevel(xp)
  const idx = levels.findIndex((l) => l.level === current.level)
  return idx < levels.length - 1 ? levels[idx + 1] : null
}

export default function LevelsPage() {
  const currentLevel = getCurrentLevel(currentXp)
  const nextLevel = getNextLevel(currentXp)

  const levelProgress = nextLevel
    ? ((currentXp - currentLevel.minXp) / (nextLevel.minXp - currentLevel.minXp)) *
      100
    : 100

  return (
    <section className="py-16 px-4 max-w-3xl mx-auto">
      <SectionTitle
        title="DELF A1 Levels"
        subtitle="Track your progress from beginner to ready"
      />

      <GlassCard className="mb-10 text-center py-8">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
          Current XP
        </p>
        <p className="text-5xl font-bold text-french-blue mb-2">{currentXp}</p>
        <Badge variant="gold" className="text-base px-4 py-1">
          {currentLevel.name}
        </Badge>
        {nextLevel && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            {nextLevel.minXp - currentXp} XP until {nextLevel.name}
          </p>
        )}
      </GlassCard>

      <div className="space-y-4">
        {levels.map((lvl) => {
          const Icon = lvl.icon
          const unlocked = currentXp >= lvl.minXp
          const isCurrent = currentLevel.level === lvl.level
          const rangeMax =
            lvl.maxXp === Infinity ? currentXp + 1000 : lvl.maxXp
          const barProgress = Math.min(
            100,
            ((currentXp - lvl.minXp) / (rangeMax - lvl.minXp)) * 100
          )

          return (
            <GlassCard
              key={lvl.level}
              className={cn(
                "flex items-center gap-4",
                isCurrent && "ring-2 ring-french-blue",
                !unlocked && "opacity-50"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-center w-12 h-12 rounded-full shrink-0",
                  unlocked
                    ? "bg-french-blue/10 text-french-blue"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                )}
              >
                <Icon className="w-6 h-6" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-dark-navy dark:text-white">
                    Level {lvl.level}: {lvl.name}
                  </h3>
                  {unlocked && <CheckCircle2 className="w-4 h-4 text-success" />}
                  {isCurrent && (
                    <Badge variant="blue" className="text-xs">Current</Badge>
                  )}
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {lvl.minXp.toLocaleString()} &ndash;{" "}
                  {lvl.maxXp === Infinity ? "\u221E" : lvl.maxXp.toLocaleString()}{" "}
                  XP
                </p>
                {isCurrent && nextLevel && (
                  <div className="mt-2">
                    <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                      <div
                        className="h-full rounded-full flag-gradient transition-all duration-500"
                        style={{
                          width: `${Math.max(0, Math.min(100, barProgress))}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>
          )
        })}
      </div>

      <GlassCard className="mt-10 text-center py-8 bg-gradient-to-r from-french-blue/5 to-french-red/5">
        <Trophy className="w-12 h-12 text-gold mx-auto mb-3" />
        <h3 className="text-2xl font-bold text-dark-navy dark:text-white mb-1">
          Ready for DELF A1
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Complete all levels to prepare for the DELF A1 exam with confidence
        </p>
      </GlassCard>
    </section>
  )
}

import { notFound } from "next/navigation"
import { modules } from "@/data/courses"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { LessonCard } from "@/components/curriculum/LessonCard"
import { GlassCard } from "@/components/ui/GlassCard"

export default async function CourseModulePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const mod = modules.find((m) => m.id === id)

  if (!mod) {
    notFound()
  }

  const totalLessons = mod.lessons.length
  const totalXp = mod.lessons.reduce((sum, l) => sum + l.xp, 0)
  const completedLessons = mod.lessons.filter((l) => l.completed).length
  const progress =
    mod.progress ??
    (totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0)

  const isLetter = /^[A-Za-z]$/.test(mod.icon)

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <SectionTitle title={mod.title} subtitle={mod.description} />

      <GlassCard className="mb-10">
        <div className="flex items-center gap-4">
          {isLetter ? (
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-french-blue/10 text-french-blue font-bold text-xl shrink-0">
              {mod.icon}
            </div>
          ) : (
            <span className="text-4xl shrink-0">{mod.icon}</span>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span>
                {totalLessons} lesson{totalLessons !== 1 ? "s" : ""}
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
              <span>{totalXp} total XP</span>
              <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
              <span>
                {completedLessons}/{totalLessons} completed
              </span>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-500 dark:text-gray-400">
                  Progress
                </span>
                <span className="font-medium text-dark-navy dark:text-white">
                  {progress}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <div
                  className="h-full rounded-full flag-gradient transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-3">
        {mod.lessons.map((lesson, i) => (
          <LessonCard key={lesson.id} lesson={lesson} index={i} />
        ))}
      </div>
    </section>
  )
}

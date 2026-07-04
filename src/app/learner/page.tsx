import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { LearnerDashboard } from "@/components/dashboard/LearnerDashboard"

export default function LearnerPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        title="Learner Portal"
        subtitle="Your personal French learning journey"
      />

      <LearnerDashboard />

      <section className="mt-16">
        <GlassCard className="relative overflow-hidden">
          <div className="absolute inset-0 flag-gradient opacity-5" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className="flex-shrink-0 w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center animate-pulse-glow">
              <span className="text-4xl">🏆</span>
            </div>
            <div className="flex-1 text-center md:text-left">
              <Badge variant="gold" className="mb-2">Achievement of the Day</Badge>
              <h3 className="text-xl md:text-2xl font-bold text-dark-navy dark:text-white">Rising Star</h3>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Complete 3 more lessons today to unlock the &ldquo;Rising Star&rdquo; achievement badge.
                You&apos;re almost there!
              </p>
            </div>
            <div className="flex-shrink-0">
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((dot) => (
                  <div
                    key={dot}
                    className={`w-3 h-3 rounded-full ${dot <= 1 ? "bg-gold" : "bg-gray-200 dark:bg-gray-700"}`}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-1">1/3 complete</p>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  )
}

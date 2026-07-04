import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"

const updates = [
  {
    title: "New Lesson Pack: French Cuisine",
    description: "Explore food vocabulary, restaurant phrases, and cultural notes about French gastronomy.",
    date: "2 days ago",
  },
  {
    title: "Speaking Practice Beta Launched",
    description: "Try our new AI-powered pronunciation feedback system for real-time speaking practice.",
    date: "1 week ago",
  },
  {
    title: "DELF A1 Mock Exam Available",
    description: "Test your readiness with our full-length DELF A1 simulation exam with instant scoring.",
    date: "2 weeks ago",
  },
]

const achievements = [
  { title: "Top Performer", description: "Complete all lessons in a unit", color: "text-gold" },
  { title: "Streak Master", description: "Maintain a 30-day streak", color: "text-french-red" },
  { title: "Vocabulary King", description: "Master 500 words", color: "text-french-blue" },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        title="Dashboard"
        subtitle="Your learning at a glance"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <GlassCard className="text-center">
          <p className="text-4xl font-bold text-french-blue mb-1">2,847</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Learners</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-4xl font-bold text-success mb-1">156</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Lessons</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-4xl font-bold text-gold mb-1">342</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Active Today</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <a href="/learner" className="group block">
          <GlassCard className="relative overflow-hidden text-center py-12 cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-br from-french-blue/10 to-french-blue/5 group-hover:from-french-blue/20 group-hover:to-french-blue/10 transition-all duration-500" />
            <div className="relative z-10">
              <div className="text-6xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold text-dark-navy dark:text-white mb-2">I&apos;m a Student</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Access your lessons, track progress, and continue learning French.
              </p>
              <Badge variant="blue">Enter Learner Portal</Badge>
            </div>
          </GlassCard>
        </a>

        <a href="/teacher" className="group block">
          <GlassCard className="relative overflow-hidden text-center py-12 cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-br from-french-red/10 to-french-red/5 group-hover:from-french-red/20 group-hover:to-french-red/10 transition-all duration-500" />
            <div className="relative z-10">
              <div className="text-6xl mb-4">👨‍🏫</div>
              <h3 className="text-2xl font-bold text-dark-navy dark:text-white mb-2">I&apos;m a Teacher</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Manage your classroom, assignments, and student progress.
              </p>
              <Badge variant="red">Enter Teacher Portal</Badge>
            </div>
          </GlassCard>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-bold text-dark-navy dark:text-white mb-4">Platform Updates</h3>
          <div className="space-y-4">
            {updates.map((update) => (
              <div key={update.title} className="pb-4 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0">
                <h4 className="font-semibold text-dark-navy dark:text-white">{update.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{update.description}</p>
                <p className="text-xs text-gray-400 mt-1">{update.date}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-bold text-dark-navy dark:text-white mb-4">Featured Achievements</h3>
          <div className="space-y-4">
            {achievements.map((ach) => (
              <div key={ach.title} className="flex items-center gap-4 p-4 rounded-xl bg-white/50 dark:bg-white/5">
                <div className={`p-3 rounded-full bg-white/50 dark:bg-white/10 ${ach.color}`}>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-dark-navy dark:text-white">{ach.title}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{ach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

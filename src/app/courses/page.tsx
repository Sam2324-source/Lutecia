"use client"

import { useState } from "react"
import {
  LayoutGrid,
  Type,
  HandMetal,
  Hash,
  Calendar,
  BookOpen,
  Landmark,
  BookA,
  Trophy,
  Monitor,
} from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { ModuleCard } from "@/components/curriculum/ModuleCard"
import { cn } from "@/lib/utils"
import { modules } from "@/data/courses"

const tabs = [
  { id: null, label: "All", icon: LayoutGrid },
  { id: "alphabet", label: "Alphabet", icon: Type },
  { id: "greetings", label: "Greetings", icon: HandMetal },
  { id: "numbers", label: "Numbers", icon: Hash },
  { id: "calendar", label: "Calendar", icon: Calendar },
  { id: "vocabulary", label: "Vocabulary", icon: BookOpen },
  { id: "culture", label: "Culture", icon: Landmark },
  { id: "grammar", label: "Grammar", icon: BookA },
  { id: "sports", label: "Sports", icon: Trophy },
  { id: "tech", label: "Tech", icon: Monitor },
]

export default function CoursesPage() {
  const [activeTab, setActiveTab] = useState<string | null>(null)

  const filtered =
    activeTab ? modules.filter((m) => m.id === activeTab) : modules

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionTitle
        title="All Courses"
        subtitle="Complete DELF A1 curriculum"
      />

      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => setActiveTab(id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
              activeTab === id
                ? "bg-french-blue text-white shadow-md shadow-french-blue/20"
                : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            )}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((mod) => (
          <ModuleCard key={mod.id} module={mod} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-12">
          No modules found for this category.
        </p>
      )}
    </section>
  )
}

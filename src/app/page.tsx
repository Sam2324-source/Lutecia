import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { HeroSection } from "@/components/home/HeroSection"
import { StatsSection } from "@/components/home/StatsSection"
import { DailyLearning } from "@/components/home/DailyLearning"
import { FeaturedLessons } from "@/components/home/FeaturedLessons"
import { LearningRoadmap } from "@/components/home/LearningRoadmap"
import { SectionTitle } from "@/components/ui/SectionTitle"

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <section className="py-20 px-4 bg-white dark:bg-dark-navy">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="Your Daily Learning"
            subtitle="Build your French skills one day at a time with personalized daily content"
          />
          <DailyLearning />
        </div>
      </section>
      <section className="py-20 px-4 bg-light-bg dark:bg-dark-navy">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="Featured Lessons"
            subtitle="Start with our most popular modules designed for DELF A1 success"
          />
          <FeaturedLessons />
        </div>
      </section>
      <section className="py-20 px-4 bg-white dark:bg-dark-navy">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="Your DELF A1 Journey"
            subtitle="Follow our structured path from beginner to confident French speaker"
          />
          <LearningRoadmap />
        </div>
      </section>
      <section className="py-24 px-4 bg-dark-navy relative overflow-hidden">
        <div className="absolute inset-0 flag-gradient opacity-5" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your French Journey?
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-xl mx-auto">
            Join thousands of learners mastering French with AI-powered lessons, interactive games, and cultural exploration.
          </p>
          <Link
            href="/courses"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-french-blue text-white font-semibold text-lg hover:bg-french-blue/90 transition-all duration-300 shadow-lg shadow-french-blue/25 hover:shadow-french-blue/40 hover:-translate-y-0.5"
          >
            Begin Learning
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  )
}

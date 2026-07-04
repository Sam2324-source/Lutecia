import { SectionTitle } from "@/components/ui/SectionTitle"
import { TeacherDashboard } from "@/components/dashboard/TeacherDashboard"

export default function TeacherPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        title="Teacher Portal"
        subtitle="Manage your French classroom"
      />

      <TeacherDashboard />
    </div>
  )
}

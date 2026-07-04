"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Users, UserCheck, ClipboardList, TrendingUp, Search, Plus,
  FileText, MessageSquare, Download, BarChart3, Clock, CheckCircle2, X, ArrowRight
} from "lucide-react"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { cn } from "@/lib/utils"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const students = [
  { name: "Emma Wilson", progress: 78, lastActive: "2 min ago", completed: 24, status: "active" as const },
  { name: "Lucas Martin", progress: 92, lastActive: "15 min ago", completed: 31, status: "active" as const },
  { name: "Sophie Chen", progress: 45, lastActive: "1 hour ago", completed: 14, status: "active" as const },
  { name: "Marcus Johnson", progress: 63, lastActive: "3 hours ago", completed: 20, status: "inactive" as const },
  { name: "Chloe Dubois", progress: 88, lastActive: "30 min ago", completed: 28, status: "active" as const },
  { name: "Hiro Tanaka", progress: 34, lastActive: "1 day ago", completed: 11, status: "inactive" as const },
  { name: "Olivia Brown", progress: 71, lastActive: "45 min ago", completed: 22, status: "active" as const },
]

const recentSubmissions = [
  { name: "Emma Wilson", assignment: "French Alphabet Quiz", score: "18/20", time: "10 min ago" },
  { name: "Sophie Chen", assignment: "Vocabulary Exercise 3", score: "14/20", time: "25 min ago" },
  { name: "Lucas Martin", assignment: "Grammar: Verb Tenses", score: "19/20", time: "1 hour ago" },
  { name: "Hiro Tanaka", assignment: "Listening Practice 2", score: "11/20", time: "3 hours ago" },
]

const performanceData = [
  { month: "Jan", avg: 65 },
  { month: "Feb", avg: 70 },
  { month: "Mar", avg: 68 },
  { month: "Apr", avg: 75 },
  { month: "May", avg: 82 },
  { month: "Jun", avg: 78 },
]

export function TeacherDashboard() {
  const [showForm, setShowForm] = useState(false)

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl md:text-4xl font-bold text-dark-navy dark:text-white">Welcome, Professor!</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your French classroom</p>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: "Total Students", value: "128", color: "text-french-blue" },
          { icon: UserCheck, label: "Active Today", value: "37", color: "text-success" },
          { icon: ClipboardList, label: "Assignments Due", value: "4", color: "text-gold" },
          { icon: TrendingUp, label: "Average Progress", value: "68%", color: "text-french-red" },
        ].map((stat) => (
          <GlassCard key={stat.label} className="flex items-center gap-4">
            <div className={cn("p-3 rounded-xl bg-white/50 dark:bg-white/5", stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-navy dark:text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          </GlassCard>
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-dark-navy dark:text-white">Students</h3>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Search className="w-4 h-4" />
              <input
                type="text"
                placeholder="Search students..."
                className="bg-transparent border-none outline-none text-sm text-dark-navy dark:text-white placeholder:text-gray-400"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-2 pr-4 font-semibold text-gray-500 dark:text-gray-400">Name</th>
                  <th className="text-left py-2 pr-4 font-semibold text-gray-500 dark:text-gray-400">Progress</th>
                  <th className="text-left py-2 pr-4 font-semibold text-gray-500 dark:text-gray-400">Last Active</th>
                  <th className="text-left py-2 pr-4 font-semibold text-gray-500 dark:text-gray-400">Completed</th>
                  <th className="text-right py-2 font-semibold text-gray-500 dark:text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.name} className="border-b border-gray-100 dark:border-gray-800 hover:bg-white/30 dark:hover:bg-white/5 transition-colors">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          student.status === "active" ? "bg-success" : "bg-gray-300 dark:bg-gray-600"
                        )} />
                        <span className="font-medium text-dark-navy dark:text-white">{student.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all",
                              student.progress >= 80 ? "bg-success" : student.progress >= 50 ? "bg-gold" : "bg-french-red"
                            )}
                            style={{ width: `${student.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{student.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">{student.lastActive}</td>
                    <td className="py-3 pr-4">
                      <Badge variant="blue">{student.completed}</Badge>
                    </td>
                    <td className="py-3 text-right">
                      <button className="text-french-blue hover:text-french-red transition-colors text-xs font-medium">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-dark-navy dark:text-white">Create Assignment</h3>
              <button
                onClick={() => setShowForm(!showForm)}
                className={cn(
                  "p-2 rounded-xl transition-all",
                  showForm
                    ? "bg-french-red/10 text-french-red"
                    : "bg-french-blue/10 text-french-blue hover:bg-french-blue/20"
                )}
              >
                {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>
            </div>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="space-y-4"
              >
                <input
                  type="text"
                  placeholder="Assignment Title"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 text-sm text-dark-navy dark:text-white placeholder:text-gray-400 outline-none focus:border-french-blue transition-colors"
                />
                <textarea
                  placeholder="Description"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 text-sm text-dark-navy dark:text-white placeholder:text-gray-400 outline-none focus:border-french-blue transition-colors resize-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 text-sm text-dark-navy dark:text-white outline-none focus:border-french-blue transition-colors"
                  />
                  <select className="w-full px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 text-sm text-dark-navy dark:text-white outline-none focus:border-french-blue transition-colors">
                    <option>French A1 - Section A</option>
                    <option>French A1 - Section B</option>
                    <option>French A2 - Section A</option>
                  </select>
                </div>
                <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-french-blue to-french-red text-white font-semibold text-sm hover:shadow-lg hover:shadow-french-blue/20 transition-all">
                  Publish Assignment
                </button>
              </motion.div>
            )}
            {!showForm && (
              <p className="text-sm text-gray-500 dark:text-gray-400">Click + to create a new assignment</p>
            )}
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-bold text-dark-navy dark:text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gold" />
              Recent Submissions
            </h3>
            <div className="space-y-3">
              {recentSubmissions.map((sub, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-white/5">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-dark-navy dark:text-white">{sub.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{sub.assignment}</p>
                  </div>
                  <div className="text-right flex-shrink-0 ml-3">
                    <p className="text-sm font-bold text-dark-navy dark:text-white">{sub.score}</p>
                    <p className="text-xs text-gray-400">{sub.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-bold text-dark-navy dark:text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-french-blue" />
            Class Performance
          </h3>
          <div className="flex items-end gap-3 h-48 pt-4">
            {performanceData.map((item) => {
              const height = (item.avg / 100) * 100
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-xs font-semibold text-dark-navy dark:text-white">{item.avg}%</span>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-french-blue to-french-blue/60 transition-all hover:from-french-red hover:to-french-red/60"
                    style={{ height: `${height}%`, minHeight: "8px" }}
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{item.month}</span>
                </div>
              )
            })}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-bold text-dark-navy dark:text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: FileText, label: "Create Quiz", color: "text-french-blue" },
              { icon: BarChart3, label: "View Reports", color: "text-success" },
              { icon: MessageSquare, label: "Message Students", color: "text-gold" },
              { icon: Download, label: "Export Data", color: "text-french-red" },
            ].map((action) => (
              <button
                key={action.label}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/50 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10 transition-all group"
              >
                <action.icon className={cn("w-6 h-6 group-hover:scale-110 transition-transform", action.color)} />
                <span className="text-sm font-medium text-dark-navy dark:text-white">{action.label}</span>
              </button>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

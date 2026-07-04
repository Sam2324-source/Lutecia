"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Clock, Tag, X, BookOpen, List } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"

const categories = ["All", "French Culture", "Gastronomy", "Tourism", "History", "Daily Life"]

const videos = [
  { title: "French Lifestyle: A Day in Paris", category: "French Culture", duration: "12:30", desc: "Experience a typical day in the life of a Parisian", objectives: ["Daily routine vocabulary", "Parisian culture", "Common expressions"] },
  { title: "French Cuisine: Making Croissants", category: "Gastronomy", duration: "15:45", desc: "Learn the art of making authentic French croissants", objectives: ["Cooking vocabulary", "Food preparation terms", "French baking culture"] },
  { title: "Visiting the Louvre Museum", category: "Tourism", duration: "20:15", desc: "Virtual tour of the world's largest art museum", objectives: ["Museum vocabulary", "Art terminology", "Directions and locations"] },
  { title: "History of the Eiffel Tower", category: "History", duration: "8:30", desc: "The fascinating story behind France's most famous landmark", objectives: ["Historical vocabulary", "Numbers and dates", "French history"] },
  { title: "Daily Life in a French Village", category: "Daily Life", duration: "18:00", desc: "Explore the charm of rural French living", objectives: ["Village vocabulary", "Nature terms", "Everyday phrases"] },
  { title: "French Cheese Guide", category: "Gastronomy", duration: "14:20", desc: "Discover the wonderful world of French cheeses", objectives: ["Food vocabulary", "Regional names", "Tasting descriptions"] },
  { title: "Exploring Mont Saint-Michel", category: "Tourism", duration: "22:00", desc: "Journey to the magnificent medieval abbey", objectives: ["Travel vocabulary", "Descriptive language", "Historical terms"] },
  { title: "French Revolution Explained", category: "History", duration: "25:00", desc: "Key events that shaped modern France", objectives: ["Historical vocabulary", "Political terms", "Cause and effect"] },
]

const categoryColors: Record<string, "blue" | "red" | "gold" | "success" | "default"> = {
  "French Culture": "blue",
  "Gastronomy": "red",
  "Tourism": "gold",
  "History": "success",
  "Daily Life": "default",
}

export default function Videos() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null)

  const filtered = activeCategory === "All" ? videos : videos.filter((v) => v.category === activeCategory)

  return (
    <>
      <section className="py-24 px-4 bg-dark-navy relative overflow-hidden">
        <div className="absolute inset-0 flag-gradient opacity-5" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <SectionTitle title="Video Learning Center" subtitle="Learn French through engaging videos" light />
        </div>
      </section>

      <section className="py-20 px-4 bg-white dark:bg-dark-navy">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-french-blue text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((video) => (
                <motion.div
                  key={video.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <GlassCard
                    className="cursor-pointer h-full flex flex-col"
                    onClick={() => setSelectedVideo(video)}
                  >
                    <div className="relative aspect-video rounded-xl bg-gradient-to-br from-french-blue/20 to-french-red/20 flex items-center justify-center mb-4 overflow-hidden group">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-french-blue/80 flex items-center justify-center group-hover:bg-french-blue transition-all group-hover:scale-110">
                          <Play className="w-5 h-5 text-white ml-0.5" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/60 text-white text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {video.duration}
                      </div>
                    </div>
                    <h3 className="font-semibold text-dark-navy dark:text-white mb-2 line-clamp-2">{video.title}</h3>
                    <div className="mt-auto flex items-center gap-2">
                      <Badge variant={categoryColors[video.category]}>{video.category}</Badge>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-6 max-w-lg w-full"
            >
              <div className="flex items-center justify-between mb-4">
                <Badge variant={categoryColors[selectedVideo.category]}>{selectedVideo.category}</Badge>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-all"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <h3 className="text-xl font-bold text-dark-navy dark:text-white mb-2">{selectedVideo.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{selectedVideo.desc}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Clock className="w-4 h-4" />
                {selectedVideo.duration}
              </div>
              <div className="p-4 rounded-xl bg-french-blue/5 border border-french-blue/10">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-dark-navy dark:text-white mb-3">
                  <List className="w-4 h-4 text-french-blue" />
                  Learning Objectives
                </h4>
                <ul className="space-y-2">
                  {selectedVideo.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-french-blue mt-1.5 flex-shrink-0" />
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
              <button className="mt-4 w-full py-3 rounded-xl bg-french-blue text-white font-medium hover:bg-french-blue/90 transition-all flex items-center justify-center gap-2">
                <Play className="w-4 h-4" />
                Watch Video
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, X, Check, ArrowRight } from "lucide-react"
import { GlassCard } from "@/components/ui/GlassCard"
import { Badge } from "@/components/ui/Badge"
import { cn } from "@/lib/utils"

const cityFacts: Record<string, string[]> = {
  Paris: ["Home to the Eiffel Tower", "City of over 2 million", "Known as the City of Light"],
  Lyon: ["Known for gastronomy", "UNESCO World Heritage site", "Capital of French silk weaving"],
  Marseille: ["Oldest city in France", "Founded in 600 BC", "Major Mediterranean port"],
  Nice: ["Beautiful Promenade des Anglais", "Hosts the Carnival of Nice", "Gateway to the French Riviera"],
  Bordeaux: ["World-famous wine region", "Home to over 300 châteaux", "UNESCO-listed city center"],
  Strasbourg: ["Home to the European Parliament", "Famous Gothic cathedral", "Blend of French and German culture"],
  Toulouse: ["Known as the Pink City", "European aerospace hub", "Home to Airbus HQ"],
  Lille: ["Historic Flemish influence", "Major art and culture scene", "Gateway to northern Europe"],
  Nantes: ["City of the Dukes of Brittany", "Birthplace of Jules Verne", "Home to the Machines of the Isle"],
  Montpellier: ["One of Europe's oldest universities", "Vibrant student city", "Mediterranean climate year-round"],
}

const cityVocabulary: Record<string, { french: string; english: string }[]> = {
  Paris: [
    { french: "la Tour Eiffel", english: "the Eiffel Tower" },
    { french: "le Louvre", english: "the Louvre" },
    { french: "la Seine", english: "the Seine" },
    { french: "l'Arc de Triomphe", english: "the Arc de Triomphe" },
    { french: "Montmartre", english: "Montmartre" },
  ],
  Lyon: [
    { french: "la gastronomie", english: "gastronomy" },
    { french: "le Vieux Lyon", english: "Old Lyon" },
    { french: "la Saône", english: "the Saône" },
    { french: "les traboules", english: "hidden passageways" },
    { french: "le bouchon", english: "traditional Lyonnais restaurant" },
  ],
  Marseille: [
    { french: "le Vieux-Port", english: "the Old Port" },
    { french: "la bouillabaisse", english: "fish stew" },
    { french: "le Mistral", english: "the Mistral wind" },
    { french: "Notre-Dame de la Garde", english: "Our Lady of the Guard" },
    { french: "les calanques", english: "the calanques" },
  ],
  Nice: [
    { french: "la Promenade des Anglais", english: "the Promenade des Anglais" },
    { french: "la mer Méditerranée", english: "the Mediterranean Sea" },
    { french: "le carnaval", english: "the carnival" },
    { french: "la plage", english: "the beach" },
    { french: "le soleil", english: "the sun" },
  ],
  Bordeaux: [
    { french: "le vin", english: "wine" },
    { french: "le château", english: "castle / winery" },
    { french: "la Garonne", english: "the Garonne river" },
    { french: "le vignoble", english: "the vineyard" },
    { french: "la dégustation", english: "tasting" },
  ],
  Strasbourg: [
    { french: "la cathédrale", english: "the cathedral" },
    { french: "le Parlement européen", english: "the European Parliament" },
    { french: "l'Alsace", english: "Alsace" },
    { french: "le choucroute", english: "sauerkraut" },
    { french: "le marché de Noël", english: "the Christmas market" },
  ],
  Toulouse: [
    { french: "la brique rose", english: "pink brick" },
    { french: "l'aérospatiale", english: "aerospace" },
    { french: "la Garonne", english: "the Garonne" },
    { french: "le Capitole", english: "the Capitol" },
    { french: "le pastel", english: "woad / pastel dye" },
  ],
  Lille: [
    { french: "la Grand Place", english: "the Main Square" },
    { french: "le beffroi", english: "the belfry" },
    { french: "la braderie", english: "the flea market" },
    { french: "le nord", english: "the north" },
    { french: "la gaufre", english: "the waffle" },
  ],
  Nantes: [
    { french: "le château des Ducs", english: "the Castle of the Dukes" },
    { french: "la Loire", english: "the Loire river" },
    { french: "les Machines de l'Île", english: "the Machines of the Isle" },
    { french: "Jules Verne", english: "Jules Verne" },
    { french: "le musée", english: "the museum" },
  ],
  Montpellier: [
    { french: "l'université", english: "the university" },
    { french: "la Place de la Comédie", english: "the Comedy Square" },
    { french: "le climat méditerranéen", english: "the Mediterranean climate" },
    { french: "l'Écusson", english: "the historic center" },
    { french: "les arènes", english: "the arenas" },
  ],
}

const cityQuizzes: Record<string, { question: string; options: string[]; correct: number }[]> = {
  Paris: [
    { question: "What river flows through Paris?", options: ["The Loire", "The Seine", "The Rhône", "The Garonne"], correct: 1 },
    { question: "What is the nickname of Paris?", options: ["The Pink City", "The City of Light", "The Port City", "The Eternal City"], correct: 1 },
  ],
  Lyon: [
    { question: "What is Lyon famous for?", options: ["Wine", "Gastronomy", "Beaches", "Skiing"], correct: 1 },
    { question: "Which UNESCO site is in Lyon?", options: ["The Old Town", "The Cathedral", "The Historic Center", "The Roman Ruins"], correct: 2 },
  ],
  Marseille: [
    { question: "When was Marseille founded?", options: ["600 BC", "100 AD", "500 BC", "1000 AD"], correct: 0 },
    { question: "What is Marseille's famous dish?", options: ["Ratatouille", "Bouillabaisse", "Coq au Vin", "Cassoulet"], correct: 1 },
  ],
  Nice: [
    { question: "What is the famous coastal road in Nice?", options: ["Champs-Élysées", "Promenade des Anglais", "Canebière", "Rue de Rivoli"], correct: 1 },
    { question: "What sea borders Nice?", options: ["Atlantic", "English Channel", "Mediterranean", "North Sea"], correct: 2 },
  ],
  Bordeaux: [
    { question: "What is Bordeaux most famous for?", options: ["Cheese", "Wine", "Fashion", "Technology"], correct: 1 },
    { question: "Which river runs through Bordeaux?", options: ["Seine", "Loire", "Garonne", "Rhône"], correct: 2 },
  ],
  Strasbourg: [
    { question: "What EU institution is in Strasbourg?", options: ["European Central Bank", "European Parliament", "European Council", "European Commission"], correct: 1 },
    { question: "Strasbourg's cathedral is built in which style?", options: ["Romanesque", "Baroque", "Gothic", "Renaissance"], correct: 2 },
  ],
  Toulouse: [
    { question: "Why is Toulouse called the Pink City?", options: ["Because of pink flowers", "Because of pink brick buildings", "Because of pink sunsets", "Because of pink wine"], correct: 1 },
    { question: "Which major company is headquartered in Toulouse?", options: ["Airbus", "Renault", "Total", "L'Oréal"], correct: 0 },
  ],
  Lille: [
    { question: "Which country borders Lille?", options: ["Germany", "Italy", "Belgium", "Spain"], correct: 2 },
    { question: "What is the famous market in Lille called?", options: ["La Braderie", "Le Marché", "Le Bazar", "La Foire"], correct: 0 },
  ],
  Nantes: [
    { question: "Which famous writer was born in Nantes?", options: ["Victor Hugo", "Jules Verne", "Alexandre Dumas", "Molière"], correct: 1 },
    { question: "Which river flows through Nantes?", options: ["Seine", "Loire", "Garonne", "Rhône"], correct: 1 },
  ],
  Montpellier: [
    { question: "What is Montpellier's main square?", options: ["Place de la Concorde", "Place de la Comédie", "Place Vendôme", "Place des Vosges"], correct: 1 },
    { question: "What type of climate does Montpellier have?", options: ["Continental", "Oceanic", "Mediterranean", "Alpine"], correct: 2 },
  ],
}

interface CityCardProps {
  city: typeof import("@/data/courses").frenchCities[number]
  onClose: () => void
}

export function CityCard({ city, onClose }: CityCardProps) {
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number | null>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({})

  const facts = cityFacts[city.name] || ["Discover this beautiful city"]
  const vocabulary = cityVocabulary[city.name] || []
  const quiz = cityQuizzes[city.name] || []

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const handleQuizAnswer = (questionIndex: number, optionIndex: number) => {
    if (!quizSubmitted) {
      setQuizAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }))
    }
  }

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true)
  }

  const correctCount = quizSubmitted
    ? quiz.filter((q, i) => quizAnswers[i] === q.correct).length
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass rounded-3xl border border-white/20 shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 pb-4 border-b border-white/10 bg-white/80 dark:bg-dark-navy/80 backdrop-blur-md">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <MapPin className="w-6 h-6 text-french-blue" />
              <h2 className="text-2xl font-bold text-dark-navy dark:text-white">{city.name}</h2>
              <Badge>{city.region}</Badge>
            </div>
            <p className="text-gray-600 dark:text-gray-400">{city.description}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-500 hover:bg-white/10 hover:text-gray-700 dark:hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <GlassCard className="!p-0 overflow-hidden">
            <button
              onClick={() => toggleSection("facts")}
              className="w-full flex items-center justify-between p-4 text-left font-semibold text-dark-navy dark:text-white"
            >
              <span>Cultural Facts</span>
              <motion.span
                animate={{ rotate: expandedSections["facts"] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </button>
            <AnimatePresence>
              {expandedSections["facts"] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <ul className="px-4 pb-4 space-y-2">
                    {facts.map((fact, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                        <Check className="w-4 h-4 mt-1 text-french-blue shrink-0" />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>

          <GlassCard className="!p-0 overflow-hidden">
            <button
              onClick={() => toggleSection("vocab")}
              className="w-full flex items-center justify-between p-4 text-left font-semibold text-dark-navy dark:text-white"
            >
              <span>Vocabulary</span>
              <motion.span
                animate={{ rotate: expandedSections["vocab"] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </button>
            <AnimatePresence>
              {expandedSections["vocab"] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 space-y-2">
                    {vocabulary.map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/50 dark:bg-white/5">
                        <span className="font-medium text-dark-navy dark:text-white">{item.french}</span>
                        <span className="text-gray-500 dark:text-gray-400">{item.english}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>

          <GlassCard className="!p-0 overflow-hidden">
            <button
              onClick={() => toggleSection("quiz")}
              className="w-full flex items-center justify-between p-4 text-left font-semibold text-dark-navy dark:text-white"
            >
              <span>Mini Quiz</span>
              <motion.span
                animate={{ rotate: expandedSections["quiz"] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </button>
            <AnimatePresence>
              {expandedSections["quiz"] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 space-y-4">
                    {quiz.map((q, qi) => (
                      <div key={qi}>
                        <p className="font-medium text-dark-navy dark:text-white mb-2">{q.question}</p>
                        <div className="space-y-1">
                          {q.options.map((opt, oi) => {
                            const isSelected = quizAnswers[qi] === oi
                            const isCorrect = quizSubmitted && q.correct === oi
                            const isWrong = quizSubmitted && isSelected && q.correct !== oi
                            return (
                              <button
                                key={oi}
                                onClick={() => handleQuizAnswer(qi, oi)}
                                disabled={quizSubmitted}
                                className={cn(
                                  "w-full text-left px-3 py-2 rounded-xl text-sm transition-all",
                                  isCorrect && "bg-success/20 text-success border border-success/30",
                                  isWrong && "bg-french-red/20 text-french-red border border-french-red/30",
                                  !quizSubmitted && isSelected && "bg-french-blue/20 text-french-blue border border-french-blue/30",
                                  !quizSubmitted && !isSelected && "bg-white/50 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-french-blue/10",
                                  quizSubmitted && !isCorrect && !isWrong && "bg-white/50 dark:bg-white/5 text-gray-500 dark:text-gray-400"
                                )}
                              >
                                {opt}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                    {!quizSubmitted && quiz.length > 0 && (
                      <button
                        onClick={handleSubmitQuiz}
                        disabled={Object.keys(quizAnswers).length !== quiz.length}
                        className="w-full py-2 rounded-xl bg-french-blue text-white font-medium hover:bg-french-blue/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit Answers
                      </button>
                    )}
                    {quizSubmitted && (
                      <p className="text-center font-medium text-dark-navy dark:text-white">
                        {correctCount}/{quiz.length} Correct
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </div>

        <div className="sticky bottom-0 p-4 border-t border-white/10 bg-white/80 dark:bg-dark-navy/80 backdrop-blur-md">
          <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-french-blue text-white font-medium hover:bg-french-blue/90 transition-all">
            Explore {city.name}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

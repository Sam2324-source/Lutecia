"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Languages, Copy, Volume2, ArrowLeftRight, Check, Globe } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"

const languages = ["French", "English", "Tamil", "Hindi"]

const sampleTranslations: Record<string, string> = {
  "Bonjour": "Hello",
  "Merci": "Thank you",
  "Je m'appelle": "My name is",
  "Comment allez-vous ?": "How are you?",
  "S'il vous plaît": "Please",
}

export default function Translator() {
  const [sourceLang, setSourceLang] = useState("French")
  const [targetLang, setTargetLang] = useState("English")
  const [input, setInput] = useState("")
  const [copied, setCopied] = useState(false)

  const translated = input ? (sampleTranslations[input] || `[Translation of "${input}" to ${targetLang}]`) : ""

  const swap = () => {
    setSourceLang(targetLang)
    setTargetLang(sourceLang)
    setInput(translated)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(translated)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <section className="py-24 px-4 bg-dark-navy relative overflow-hidden">
        <div className="absolute inset-0 flag-gradient opacity-5" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <SectionTitle title="AI Translator" subtitle="Translate between French, English, Tamil, and Hindi" light />
        </div>
      </section>

      <section className="py-20 px-4 bg-white dark:bg-dark-navy">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <select
                  value={sourceLang}
                  onChange={(e) => setSourceLang(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-navy text-dark-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-french-blue/50"
                >
                  {languages.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <button
                onClick={swap}
                className="p-3 rounded-xl bg-french-blue/10 text-french-blue hover:bg-french-blue/20 transition-all"
              >
                <ArrowLeftRight className="w-5 h-5" />
              </button>
              <div className="flex-1">
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-navy text-dark-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-french-blue/50"
                >
                  {languages.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Type in ${sourceLang}...`}
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-navy text-dark-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-french-blue/50 transition-all resize-none"
                />
                <div className="flex items-center gap-2 mt-2">
                  <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-all">
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div>
                <div className="w-full min-h-[150px] px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-dark-navy dark:text-white">
                  {translated || <span className="text-gray-400">Translation appears here...</span>}
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={copyToClipboard}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-all"
                  >
                    {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-all">
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-16">
            <h3 className="text-2xl font-bold text-dark-navy dark:text-white mb-6 text-center">Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Globe, title: "Context-Aware", desc: "Understands sentence context for accurate translations" },
                { icon: Languages, title: "Grammar Tips", desc: "Explains grammar rules behind translations" },
                { icon: Copy, title: "Vocabulary", desc: "Suggests related words and phrases" },
                { icon: Volume2, title: "Pronunciation", desc: "Listen to correct pronunciation" },
              ].map((f) => (
                <GlassCard key={f.title} className="text-center">
                  <f.icon className="w-8 h-8 text-french-blue mx-auto mb-3" />
                  <h4 className="font-semibold text-dark-navy dark:text-white mb-1">{f.title}</h4>
                  <p className="text-xs text-gray-500">{f.desc}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { GlassCard } from "@/components/ui/GlassCard"

const faqs = [
  { q: "How do I start learning?", a: "Simply create a free account and begin with our placement test or jump straight into the first module. All courses are self-paced." },
  { q: "What is DELF A1?", a: "DELF A1 is an internationally recognized French language certification for beginners. It tests basic communication skills in everyday situations." },
  { q: "Is Lutetia free?", a: "We offer a generous free tier with access to basic lessons and daily content. Premium features unlock advanced lessons, AI coaching, and detailed analytics." },
  { q: "Can teachers use Lutetia?", a: "Yes! Our Teacher Portal provides classroom management, assignment creation, progress tracking, and performance analytics for entire classes." },
  { q: "How does the AI tutor work?", a: "Our AI analyzes your learning patterns, identifies weak areas, and generates personalized exercises, explanations, and study plans." },
]

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="py-24 px-4 bg-dark-navy relative overflow-hidden">
        <div className="absolute inset-0 flag-gradient opacity-5" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <SectionTitle title="Contact Us" subtitle="Get in touch with the Lutetia team" light />
        </div>
      </section>

      <section className="py-20 px-4 bg-white dark:bg-dark-navy">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-dark-navy dark:text-white mb-6">Send us a message</h3>
            {submitted ? (
              <GlassCard className="text-center py-12">
                <Send className="w-12 h-12 text-success mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-dark-navy dark:text-white mb-2">Message Sent!</h4>
                <p className="text-gray-500">We&apos;ll get back to you within 24 hours.</p>
              </GlassCard>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-navy text-dark-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-french-blue/50 transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-navy text-dark-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-french-blue/50 transition-all"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-navy text-dark-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-french-blue/50 transition-all"
                />
                <textarea
                  placeholder="Your Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-navy text-dark-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-french-blue/50 transition-all resize-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-french-blue text-white font-medium hover:bg-french-blue/90 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-dark-navy dark:text-white mb-6">Contact Information</h3>
            <GlassCard className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-french-blue mt-1" />
              <div>
                <h4 className="font-semibold text-dark-navy dark:text-white">Email</h4>
                <p className="text-sm text-gray-500">hello@lutetia.com</p>
              </div>
            </GlassCard>
            <GlassCard className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-french-blue mt-1" />
              <div>
                <h4 className="font-semibold text-dark-navy dark:text-white">Location</h4>
                <p className="text-sm text-gray-500">Paris, France</p>
              </div>
            </GlassCard>
            <GlassCard className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-french-blue mt-1" />
              <div>
                <h4 className="font-semibold text-dark-navy dark:text-white">Phone</h4>
                <p className="text-sm text-gray-500">+33 1 23 45 67 89</p>
              </div>
            </GlassCard>

            <div className="pt-6">
              <h3 className="text-xl font-bold text-dark-navy dark:text-white mb-4">FAQ</h3>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <details
                    key={i}
                    className="group rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                  >
                    <summary className="px-4 py-3 cursor-pointer text-sm font-medium text-dark-navy dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      {faq.q}
                    </summary>
                    <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

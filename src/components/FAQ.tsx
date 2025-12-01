"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

const faqs = [
  {
    question: "How do I get started?",
    answer:
      "Simply download TorrFusion from the App Store or Google Play, install it, and you're ready to go! No registration or account creation required. Just open the app and start searching.",
  },
  {
    question: "Is it safe to use?",
    answer:
      "TorrFusion itself is safe and doesn't track your activity. However, you must be extremely careful about what you download. Torrent files can contain malware, viruses, or illegal content. Always verify the source, check file sizes, read comments, and scan downloads with antivirus software. Only download content you have the legal right to access.",
  },
  {
    question: "Which platforms are supported?",
    answer:
      "TorrFusion is available for both Android and iOS devices. We're constantly working on new features and platform support.",
  },
  {
    question: "Can I stream while downloading?",
    answer:
      "Absolutely! TorrFusion includes a built-in media player that lets you start watching movies and shows even before the download completes.",
  },
  {
    question: "How many torrent sites can I search?",
    answer:
      "TorrFusion searches across 20+ popular torrent sites simultaneously, giving you the most comprehensive results possible.",
  },
  {
    question: "Does it work offline?",
    answer:
      "You can manage and play downloaded content offline. However, searching for new torrents requires an internet connection.",
  },
]

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={false}
      className="border-b border-gray-200 dark:border-gray-800 last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-[rgb(var(--primary))] transition-colors"
      >
        <span className="text-lg font-semibold text-gray-900 dark:text-white pr-8">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-gray-500" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
          {answer}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white dark:bg-[#030014]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-[var(--font-jakarta)] mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Everything you need to know about TorrFusion
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-gray-50 dark:bg-white/5 rounded-3xl p-8 md:p-12"
        >
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Still have questions?
          </p>
          <a
            href="mailto:support@torrfusion.com"
            className="inline-flex items-center text-[rgb(var(--primary))] hover:underline font-medium"
          >
            Contact Support →
          </a>
        </motion.div>
      </div>
    </section>
  )
}

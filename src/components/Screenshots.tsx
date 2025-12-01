"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const screenshots = [
  {
    title: "Universal Search",
    description:
      "Search across 20+ torrent sites with one query. Smart filters and category support.",
    image: "/screenshots/search.png",
  },
  {
    title: "Download Manager",
    description:
      "Track multiple downloads with real-time progress. Pause, resume, and prioritize torrents.",
    image: "/screenshots/downloads.png",
  },
  {
    title: "Built-in Player",
    description:
      "Stream while downloading. Watch movies and shows without waiting for completion.",
    image: "/screenshots/player.png",
  },
]

export default function Screenshots() {
  return (
    <section id="screenshots" className="py-24 bg-gray-50 dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-[var(--font-jakarta)] mb-4">
            Beautiful. <span className="text-gradient">Powerful.</span> Simple.
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A glimpse into the TorrFusion experience. Designed for speed, built
            for privacy.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {screenshots.map((screenshot, index) => (
            <motion.div
              key={screenshot.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative mb-6 rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-200 dark:border-gray-800 group-hover:scale-105 transition-transform duration-300">
                <Image
                  src={screenshot.image}
                  alt={screenshot.title}
                  width={300}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold font-[var(--font-jakarta)] mb-2 text-gray-900 dark:text-white">
                  {screenshot.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {screenshot.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

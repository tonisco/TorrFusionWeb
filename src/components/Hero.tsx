"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Sparkles } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden hero-gradient">
      <div className="absolute inset-0 mesh-gradient opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-sm font-medium text-blue-700 dark:text-blue-400 mb-6"
              >
                <Sparkles className="w-4 h-4" />
                <span>Now available for Android & iOS</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-[var(--font-jakarta)] leading-tight mb-6">
                The Ultimate
                <br />
                <span className="text-gradient">Torrent Experience</span>
              </h1>

              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
                Search across 20+ torrent sites, download at lightning speeds,
                and stream instantly. All in one beautiful, privacy-first app.
              </p>
            </div>

            <div id="download" className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#"
                className="inline-flex items-center justify-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  width={180}
                  height={60}
                  className="h-14 w-auto hover:scale-105 transition-transform"
                />
              </a>

              <a
                href="#"
                className="inline-flex items-center justify-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on the App Store"
                  width={180}
                  height={60}
                  className="h-14 w-auto hover:scale-105 transition-transform"
                />
              </a>
            </div>

            <div className="flex items-center gap-8 pt-6 text-sm">
              <div>
                <div className="text-3xl font-bold text-[rgb(var(--primary))] font-[var(--font-jakarta)]">
                  10K+
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Downloads
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[rgb(var(--accent))] font-[var(--font-jakarta)]">
                  4.8★
                </div>
                <div className="text-gray-600 dark:text-gray-400">Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient font-[var(--font-jakarta)]">
                  Free
                </div>
                <div className="text-gray-600 dark:text-gray-400">Forever</div>
              </div>
            </div>
          </motion.div>

          {/* Right - App Screenshots */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative lg:h-[700px] flex items-center justify-center"
          >
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[rgb(var(--primary))] opacity-20 dark:opacity-10 blur-[120px] rounded-full animate-pulse" />

            {/* Screenshots Grid */}
            <div className="relative grid grid-cols-3 gap-4 z-10">
              {[
                {
                  src: "/screenshots/search.png",
                  delay: 0.4,
                  scale: 0.95,
                  y: 20,
                },
                {
                  src: "/screenshots/downloads.png",
                  delay: 0.5,
                  scale: 1.05,
                  y: 0,
                },
                {
                  src: "/screenshots/player.png",
                  delay: 0.6,
                  scale: 0.95,
                  y: 20,
                },
              ].map((screenshot, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: screenshot.y }}
                  transition={{ duration: 0.6, delay: screenshot.delay }}
                  whileHover={{ scale: screenshot.scale * 1.05, y: -10 }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-300 dark:border-gray-700"
                  style={{ transform: `scale(${screenshot.scale})` }}
                >
                  <Image
                    src={screenshot.src}
                    alt={`App screenshot ${i + 1}`}
                    width={200}
                    height={400}
                    className="w-full h-auto"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

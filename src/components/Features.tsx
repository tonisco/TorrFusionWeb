"use client"

import { motion } from "framer-motion"
import { Search, Zap, Play, Shield, Smartphone } from "lucide-react"
import clsx from "clsx"

const features = [
  {
    title: "Universal Search",
    description:
      "Search across 20+ torrent sites simultaneously with one query.",
    icon: Search,
    className: "md:col-span-2",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Lightning Fast",
    description: "Built on Libtorrent for maximum download speeds.",
    icon: Zap,
    className: "md:col-span-1",
    gradient: "from-yellow-500/20 to-orange-500/20",
  },
  {
    title: "Instant Streaming",
    description: "Watch movies and shows while they download. No waiting.",
    icon: Play,
    className: "md:col-span-1",
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "Privacy First",
    description: "Built-in VPN support and encryption to keep you safe.",
    icon: Shield,
    className: "md:col-span-2",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Cross Platform",
    description: "Sync your history across Android and iOS devices.",
    icon: Smartphone,
    className: "md:col-span-3",
    gradient: "from-indigo-500/20 to-blue-500/20",
  },
]

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 relative bg-white dark:bg-[#030014]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-[var(--font-jakarta)] mb-4"
          >
            Everything you need. <br />
            <span className="text-gray-500 dark:text-gray-400">
              Nothing you don't.
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={clsx(
                "glass-card rounded-3xl p-8 relative overflow-hidden group bg-white/50 dark:bg-white/5",
                feature.className
              )}
            >
              <div
                className={clsx(
                  "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                  feature.gradient
                )}
              />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 dark:from-white/10 dark:to-white/20 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-[var(--font-jakarta)] mb-2 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

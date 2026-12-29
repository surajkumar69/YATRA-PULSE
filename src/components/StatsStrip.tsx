"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Headphones, Plane, Sparkles } from "lucide-react";
import { HIGHLIGHT_STATS } from "@/data/travelData";

const ICON_MAP = {
  globe: Globe,
  sparkles: Sparkles,
  plane: Plane,
  headset: Headphones,
} as const;

export function StatsStrip() {
  return (
    <section
      aria-label="Key travel highlights"
      className="relative z-10 border-b border-navy-900/8 bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {HIGHLIGHT_STATS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative flex items-start gap-4 rounded-2xl border border-navy-900/8 bg-gradient-to-br from-white to-teal-50/45 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/50 hover:shadow-lg hover:shadow-navy-900/8"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400 shadow-md shadow-navy-900/20 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold leading-snug text-navy-900">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.subtitle}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-4 bottom-0 h-[3px] w-10 rounded-t-full bg-gold-400/70 transition-all duration-300 group-hover:w-20 group-hover:bg-teal-500"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

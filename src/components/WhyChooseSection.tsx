"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Globe,
  Heart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/travelData";
import { PulseDivider } from "./BrandMotifs";

const ICON_MAP = {
  sparkles: Sparkles,
  globe: Globe,
  heart: Heart,
  compass: Compass,
  shield: ShieldCheck,
  message: MessageCircle,
} as const;

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-heading"
      className="bg-navy-mesh relative overflow-hidden py-20 text-white lg:py-28"
    >
      {/* Subtle decorative ECG background waveform */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 120"
        fill="none"
        className="pointer-events-none absolute top-10 left-0 w-full opacity-[0.07]"
      >
        <path
          d="M0 65 H240 L275 18 L315 108 L355 32 L388 80 L415 65 H760 L795 22 L832 104 L868 38 L898 76 L925 65 H1200"
          stroke="#38c5d0"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <PulseDivider tone="gold" />
            <span className="text-xs font-bold tracking-[0.2em] text-gold-300 uppercase">
              The Heartbeat of Travel
            </span>
            <PulseDivider tone="gold" />
          </div>
          <h2
            id="why-heading"
            className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Why Choose Yatra Pulse?
          </h2>
          <p className="mt-4 text-base text-teal-100/85">
            Thoughtful itineraries, clear communication, and genuine travel care
            built around every traveller&apos;s journey.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative rounded-[24px] border border-white/12 bg-white/[0.06] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/55 hover:bg-white/[0.1]"
              >
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 text-white shadow-lg shadow-teal-950/35 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200/85">
                  {item.description}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute right-7 bottom-0 h-[3px] w-0 rounded-t-full bg-gold-400 transition-all duration-300 group-hover:w-16"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

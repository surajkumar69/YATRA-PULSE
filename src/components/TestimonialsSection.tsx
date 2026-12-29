"use client";

import React from "react";
import { motion } from "framer-motion";
import { Info, Quote } from "lucide-react";
import { PLACEHOLDER_TESTIMONIALS } from "@/data/travelData";
import { PulseDivider } from "./BrandMotifs";

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-2 flex items-center justify-center gap-3">
            <PulseDivider tone="teal" />
            <span className="font-display text-lg font-semibold italic text-teal-600">
              Traveller Stories
            </span>
            <PulseDivider tone="gold" />
          </div>
          <h2
            id="testimonials-heading"
            className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl"
          >
            Guest Testimonials
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            This showcase is ready for verified Yatra Pulse traveller feedback.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-4 py-1.5 text-xs font-semibold text-navy-900">
            <Info className="h-3.5 w-3.5 shrink-0 text-gold-600" />
            <span>
              Development preview: Placeholder cards shown — replace with genuine
              reviews before publishing.
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PLACEHOLDER_TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col rounded-[24px] border border-dashed border-navy-900/20 bg-gradient-to-br from-canvas to-white p-7 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Quote className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-800">
                  {item.slotLabel}
                </span>
              </div>

              <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-slate-600 italic sm:text-[15px]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 border-t border-navy-900/10 pt-4">
                <p className="font-display text-base font-bold text-navy-900">
                  {item.travelerRole}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-teal-700">
                  {item.tripType}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

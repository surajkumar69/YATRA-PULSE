"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Compass, MapPin, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";
import { PulseDivider, WhatsAppIcon } from "./BrandMotifs";

export function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-canvas py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-teal-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold-200/35 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[28px] shadow-2xl shadow-navy-900/15">
              <img
                src="/images/hero/about-journey.jpg"
                alt="High-altitude Himalayan lake and majestic mountain landscape"
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/25 bg-navy-950/65 p-4 text-white backdrop-blur-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-gold-300 uppercase">
                    Proudly Based In
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {SITE_CONFIG.location.city}, {SITE_CONFIG.location.district},{" "}
                    {SITE_CONFIG.location.state}
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary Accent Card */}
            <div className="absolute -top-6 -right-4 hidden w-48 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block lg:-right-8">
              <img
                src="/images/destinations/darjeeling.jpg"
                alt="Darjeeling tea gardens at sunrise"
                width={400}
                height={300}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="bg-navy-900 px-3 py-2 text-center">
                <p className="text-[11px] font-bold tracking-wider text-gold-300 uppercase">
                  All India Tourism
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="font-display text-lg font-semibold italic text-teal-600">
                About Yatra Pulse
              </span>
              <PulseDivider tone="teal" />
            </div>

            <h2
              id="about-heading"
              className="font-display text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:text-5xl"
            >
              Your Trusted Travel Partner
            </h2>

            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
              Yatra Pulse is your trusted partner for unforgettable travel
              experiences. Based in Bidhannagar, West Bengal, we aim to make
              travelling easier, more comfortable and memorable. From exploring
              beautiful destinations across India to discovering international
              travel opportunities, we help turn your travel dreams into reality.
            </p>

            {/* Core Pillar Chips */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Compass,
                  title: "Tailored Itineraries",
                  text: "Routes shaped around your dates, pace, and interests.",
                },
                {
                  icon: ShieldCheck,
                  title: "End-to-End Guidance",
                  text: "Smooth assistance for stays, transfers, and sightseeing.",
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3 rounded-2xl border border-navy-900/8 bg-white p-4 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-navy-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 rounded-2xl border border-teal-200 bg-white p-5 shadow-sm">
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      Rooted in Darjeeling District, Serving All of India
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        <span>
                          Strong familiarity with Eastern Himalayan routes including
                          Darjeeling, Sikkim, and Northeast circuits.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        <span>
                          Pan-India holiday coverage spanning Kashmir, Himachal,
                          Rajasthan, Kerala, Goa, Meghalaya, and Andaman &amp; Nicobar.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        <span>
                          Direct WhatsApp planning for quick itinerary customization
                          and responsive traveller support.
                        </span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-navy-900/20 transition-all hover:-translate-y-0.5 hover:bg-teal-600"
              >
                <span>{expanded ? "Show Less" : "Discover More"}</span>
                <ArrowRight
                  className={`h-4 w-4 transition-transform ${
                    expanded ? "rotate-90" : ""
                  }`}
                />
              </button>
              <a
                href={getWhatsAppUrl(
                  "Hello Yatra Pulse! I'd love to speak with a travel planner about an upcoming trip."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-navy-900/15 bg-white px-6 py-3 text-sm font-bold text-navy-900 transition-all hover:border-teal-500 hover:bg-teal-50"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#1fa855]" />
                <span>Talk to a Planner</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

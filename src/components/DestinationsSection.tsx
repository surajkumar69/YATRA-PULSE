"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  Globe,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";
import {
  DESTINATIONS,
  type Destination,
  type DestinationRegion,
} from "@/data/travelData";
import { getWhatsAppUrl } from "@/config/site";
import { PulseDivider, WhatsAppIcon } from "./BrandMotifs";

export function DestinationsSection() {
  const [regionFilter, setRegionFilter] = useState<"All" | DestinationRegion>(
    "All"
  );
  const [selected, setSelected] = useState<Destination | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const featured = useMemo(
    () =>
      DESTINATIONS.filter((d) => d.featuredOrder !== undefined).sort(
        (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
      ),
    []
  );

  const filtered = useMemo(() => {
    if (regionFilter === "All") return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.region === regionFilter);
  }, [regionFilter]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  // Light-dismiss fallback for browsers without closedby="any"
  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) setSelected(null);
  };

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="font-display text-lg font-semibold italic text-teal-600">
                Choose Destination
              </span>
              <PulseDivider tone="gold" />
            </div>
            <h2
              id="destinations-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl"
            >
              Popular Destinations
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              From serene Himalayan valleys and royal palaces across India to
              iconic global coastlines—explore every destination with tailored
              planning.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="inline-flex rounded-full border border-navy-900/10 bg-canvas p-1.5"
            role="tablist"
            aria-label="Filter destinations by region"
          >
            {(["All", "Domestic", "International"] as const).map((tab) => {
              const active = regionFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRegionFilter(tab)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${
                    active
                      ? "bg-navy-900 text-white shadow-md"
                      : "text-navy-900/75 hover:text-teal-700"
                  }`}
                >
                  {tab === "All"
                    ? `All (${DESTINATIONS.length})`
                    : tab === "Domestic"
                    ? "India (9)"
                    : "International (5)"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reference-inspired Editorial Featured Bento Grid (shown on All) */}
        {regionFilter === "All" && featured.length >= 5 && (
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:h-[520px]">
            {/* Hero Left Spotlight */}
            <button
              type="button"
              onClick={() => setSelected(featured[0])}
              className="group relative h-80 overflow-hidden rounded-[24px] text-left shadow-lg lg:col-span-1 lg:h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500"
            >
              <img
                src={featured[0].image}
                alt={featured[0].alt}
                width={800}
                height={1000}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-1 text-xs font-extrabold text-navy-950 shadow">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Featured Spotlight</span>
              </div>
              <div className="absolute right-6 bottom-6 left-6 text-white">
                <p className="text-xs font-bold tracking-widest text-teal-300 uppercase">
                  {featured[0].region} · {featured[0].country}
                </p>
                <h3 className="font-display mt-1 text-3xl font-extrabold">
                  {featured[0].name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-white/85">
                  {featured[0].shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-gold-300 transition-transform group-hover:translate-x-1">
                  Explore {featured[0].name} <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>

            {/* Right 2x2 Bento Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-rows-2">
              {featured.slice(1, 5).map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setSelected(dest)}
                  className="group relative h-60 overflow-hidden rounded-[24px] text-left shadow-md lg:h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500"
                >
                  <img
                    src={dest.image}
                    alt={dest.alt}
                    width={800}
                    height={550}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/88 via-navy-950/20 to-transparent" />
                  <div className="absolute top-4 left-4 rounded-full border border-white/25 bg-navy-950/55 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                    {dest.region}
                  </div>
                  <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-3 text-white">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold leading-tight">
                        {dest.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-gold-300">
                        {dest.idealDuration}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all group-hover:bg-gold-500 group-hover:text-navy-950">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Complete Destinations Collection Grid (All 14 visible when All) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((dest, idx) => (
            <motion.article
              key={dest.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-navy-900/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-xl hover:shadow-navy-900/10"
            >
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                  src={dest.image}
                  alt={dest.alt}
                  width={640}
                  height={448}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                <span
                  className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase shadow-sm backdrop-blur-sm ${
                    dest.region === "International"
                      ? "bg-teal-600/90 text-white"
                      : "bg-navy-900/88 text-gold-300"
                  }`}
                >
                  {dest.region === "International" ? (
                    <Globe className="h-3 w-3" />
                  ) : (
                    <MapPin className="h-3 w-3" />
                  )}
                  {dest.region}
                </span>
                <span className="absolute right-3.5 bottom-3 text-xs font-semibold text-white/95 drop-shadow">
                  {dest.country}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-bold text-navy-900">
                  {dest.name}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {dest.shortDescription}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-navy-900/8 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                    <Clock className="h-3.5 w-3.5" />
                    {dest.idealDuration}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(dest)}
                    className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-4 py-2 text-xs font-bold text-white transition-all hover:bg-teal-600"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Native Accessible <dialog> Destination Details Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="dest-modal-title"
        onClose={() => setSelected(null)}
        onClick={handleDialogClick}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {selected && (
          <div className="w-[min(92vw,46rem)] overflow-hidden rounded-[28px] bg-white shadow-2xl">
            <div className="relative h-64 sm:h-72">
              <img
                src={selected.image}
                alt={selected.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close destination details"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg transition-colors hover:bg-gold-400"
                autoFocus
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute right-6 bottom-5 left-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-extrabold text-navy-950 uppercase">
                  {selected.region} · {selected.country}
                </span>
                <h1
                  id="dest-modal-title"
                  className="font-display mt-2 text-3xl font-extrabold sm:text-4xl"
                >
                  {selected.name}
                </h1>
              </div>
            </div>

            <div className="max-h-[55dvh] overflow-y-auto p-6 sm:p-7">
              <p className="text-base leading-relaxed text-slate-700">
                {selected.overview}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl bg-teal-50 p-3.5">
                  <Calendar className="h-5 w-5 shrink-0 text-teal-700" />
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-teal-700 uppercase">
                      Best Time to Visit
                    </p>
                    <p className="text-sm font-semibold text-navy-900">
                      {selected.bestSeason}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-gold-50 p-3.5">
                  <Clock className="h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-gold-600 uppercase">
                      Suggested Duration
                    </p>
                    <p className="text-sm font-semibold text-navy-900">
                      {selected.idealDuration}
                    </p>
                  </div>
                </div>
              </div>

              <h2 className="mt-6 text-xs font-extrabold tracking-widest text-navy-900 uppercase">
                Signature Highlights
              </h2>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selected.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-xl border border-navy-900/8 bg-canvas p-3 text-sm font-medium text-navy-900"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal-500"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl(
                    `Hello Yatra Pulse! I'd like to explore customized tour packages for ${selected.name} (${selected.idealDuration}). Please share itinerary options.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1fa855] to-[#128c45] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:brightness-105"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Enquire for {selected.name}</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center justify-center rounded-full border-2 border-navy-900/15 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-teal-500 hover:bg-teal-50"
                >
                  Send Enquiry Form
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

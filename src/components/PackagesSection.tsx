"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Eye,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";
import {
  PACKAGE_CATEGORIES,
  TOUR_PACKAGES,
  type PackageCategory,
  type TourPackage,
} from "@/data/travelData";
import { getWhatsAppUrl } from "@/config/site";
import { PulseDivider, WhatsAppIcon } from "./BrandMotifs";

interface PackagesSectionProps {
  activeCategory: "All" | PackageCategory;
  onCategoryChange: (category: "All" | PackageCategory) => void;
  destinationFilter: string;
  onClearDestinationFilter: () => void;
}

export function PackagesSection({
  activeCategory,
  onCategoryChange,
  destinationFilter,
  onClearDestinationFilter,
}: PackagesSectionProps) {
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedPackage) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedPackage]);

  const filteredPackages = useMemo(() => {
    return TOUR_PACKAGES.filter((pkg) => {
      const catMatch =
        activeCategory === "All" || pkg.categories.includes(activeCategory);
      const destMatch =
        !destinationFilter ||
        pkg.destination
          .toLowerCase()
          .includes(destinationFilter.toLowerCase()) ||
        pkg.title.toLowerCase().includes(destinationFilter.toLowerCase());
      return catMatch && destMatch;
    });
  }, [activeCategory, destinationFilter]);

  const handleReset = () => {
    onCategoryChange("All");
    onClearDestinationFilter();
  };

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) setSelectedPackage(null);
  };

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-2 flex items-center justify-center gap-3">
            <PulseDivider tone="teal" />
            <span className="font-display text-lg font-semibold italic text-teal-600">
              Curated Journeys
            </span>
            <PulseDivider tone="gold" />
          </div>
          <h2
            id="packages-heading"
            className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl"
          >
            Featured Tour Packages
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Every itinerary is customized around your travel dates, stay
            preferences, and group size. Request a tailored quote directly on
            WhatsApp—no hidden surprises.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:justify-center"
          role="tablist"
          aria-label="Tour package categories"
        >
          {PACKAGE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:px-5 sm:py-2.5 sm:text-sm ${
                  active
                    ? "border-navy-900 bg-navy-900 text-gold-300 shadow-lg shadow-navy-900/15"
                    : "border-navy-900/12 bg-white text-navy-900 hover:border-teal-500 hover:bg-teal-50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {destinationFilter && (
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-1.5 text-sm font-semibold text-navy-900">
              Filtering by destination: <strong>{destinationFilter}</strong>
              <button
                type="button"
                onClick={handleReset}
                className="ml-1 rounded-full bg-navy-900/10 p-0.5 hover:bg-navy-900/20"
                aria-label="Clear destination filter"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          </div>
        )}

        {/* Package Cards Grid */}
        {filteredPackages.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-teal-400/60 bg-white p-12 text-center shadow-sm">
            <Sparkles className="mx-auto h-10 w-10 text-teal-600" />
            <h3 className="font-display mt-4 text-2xl font-bold text-navy-900">
              Need a custom {destinationFilter || activeCategory} itinerary?
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
              We craft personalized tours across all Indian and international
              destinations. Tell us your dates and we&apos;ll send a custom plan.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-full border border-navy-900/15 bg-canvas px-6 py-2.5 text-sm font-bold text-navy-900 hover:bg-teal-50"
              >
                View All Packages
              </button>
              <a
                href={getWhatsAppUrl(
                  `Hello Yatra Pulse! I'm looking for a custom ${activeCategory} itinerary${
                    destinationFilter ? ` to ${destinationFilter}` : ""
                  }. Please share options.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-6 py-2.5 text-sm font-bold text-white shadow-md hover:bg-[#178d47]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Request Custom Quote</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPackages.map((pkg, idx) => (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-navy-900/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-xl hover:shadow-navy-900/10"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={pkg.image}
                    alt={pkg.alt}
                    width={640}
                    height={420}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" />
                  {pkg.badge && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-extrabold text-navy-950 shadow">
                      {pkg.badge}
                    </span>
                  )}
                  <span className="absolute right-3.5 bottom-3 inline-flex items-center gap-1 rounded-full bg-navy-950/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    <Clock className="h-3 w-3 text-gold-400" />
                    {pkg.duration}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-teal-700">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {pkg.destination}
                    </span>
                    <span className="truncate text-[11px] text-slate-500">
                      {pkg.categories[0].replace(" Packages", "")}
                    </span>
                  </div>

                  <h3 className="font-display mt-2 text-xl font-bold leading-snug text-navy-900">
                    {pkg.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {pkg.shortDescription}
                  </p>

                  {/* Price row — strictly shows price only when provided */}
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-teal-50/75 px-3.5 py-2.5">
                    <span className="text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                      Pricing
                    </span>
                    <span className="text-sm font-extrabold text-navy-900">
                      {pkg.startingPrice ? pkg.startingPrice : "Custom Quote"}
                    </span>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedPackage(pkg)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-navy-900/15 bg-white px-3 py-2.5 text-xs font-bold text-navy-900 transition-all hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Details</span>
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Hello Yatra Pulse! I'm interested in the "${pkg.title}" (${pkg.duration}) for ${pkg.destination}. Please share pricing and itinerary details.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1fa855] px-3 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#168d46]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Native Accessible <dialog> Package Details Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="pkg-modal-title"
        onClose={() => setSelectedPackage(null)}
        onClick={handleDialogClick}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {selectedPackage && (
          <div className="w-[min(92vw,48rem)] overflow-hidden rounded-[28px] bg-white shadow-2xl">
            <div className="relative h-60 sm:h-68">
              <img
                src={selectedPackage.image}
                alt={selectedPackage.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedPackage(null)}
                aria-label="Close package details"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg hover:bg-gold-400"
                autoFocus
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute right-6 bottom-5 left-6 text-white">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-extrabold text-navy-950">
                    {selectedPackage.duration}
                  </span>
                  <span className="rounded-full border border-white/30 bg-navy-950/50 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                    {selectedPackage.destination}
                  </span>
                </div>
                <h1
                  id="pkg-modal-title"
                  className="font-display mt-2 text-2xl font-extrabold sm:text-3xl"
                >
                  {selectedPackage.title}
                </h1>
              </div>
            </div>

            <div className="max-h-[58dvh] overflow-y-auto p-6 sm:p-7">
              <p className="text-base leading-relaxed text-slate-700">
                {selectedPackage.overview}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 px-5 py-3.5">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-teal-700 uppercase">
                    Package Pricing
                  </p>
                  <p className="text-lg font-extrabold text-navy-900">
                    {selectedPackage.startingPrice
                      ? selectedPackage.startingPrice
                      : "Tailored Quote on Request"}
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-600">
                  Final tariff depends on dates, hotels &amp; group size.
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h2 className="text-xs font-extrabold tracking-widest text-navy-900 uppercase">
                    Trip Highlights
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {selectedPackage.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold-500"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-xs font-extrabold tracking-widest text-navy-900 uppercase">
                    Assistance &amp; Inclusions
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {selectedPackage.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(
                    `Hello Yatra Pulse! I'd like a customized quote for "${selectedPackage.title}" (${selectedPackage.duration}, ${selectedPackage.destination}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1fa855] to-[#128c45] px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:brightness-105"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setSelectedPackage(null)}
                  className="inline-flex items-center justify-center rounded-full border-2 border-navy-900/15 px-6 py-3 text-sm font-bold text-navy-900 hover:border-teal-500 hover:bg-teal-50"
                >
                  Enquiry Form
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

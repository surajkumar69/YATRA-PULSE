"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/travelData";
import { PulseDivider } from "./BrandMotifs";

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items = useMemo(() => {
    if (category === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) setActiveIndex(null);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-2 flex items-center justify-center gap-3">
            <PulseDivider tone="teal" />
            <span className="font-display text-lg font-semibold italic text-teal-600">
              Visual Inspiration
            </span>
            <PulseDivider tone="gold" />
          </div>
          <h2
            id="gallery-heading"
            className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl"
          >
            Travel Gallery
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Mountains, turquoise beaches, cultural icons, and global skylines
            waiting for your next chapter.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="no-scrollbar mt-9 flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:justify-center"
          role="tablist"
          aria-label="Filter gallery by theme"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:px-5 sm:text-sm ${
                  active
                    ? "border-teal-600 bg-teal-600 text-white shadow-md"
                    : "border-navy-900/12 bg-white text-navy-900 hover:border-teal-500 hover:bg-teal-50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Cinematic Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: (idx % 4) * 0.04 }}
              onClick={() => setActiveIndex(idx)}
              className={`group relative h-64 overflow-hidden rounded-[22px] bg-slate-200 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500 ${
                category === "All" && item.span === "wide"
                  ? "sm:col-span-2"
                  : ""
              }`}
              aria-label={`View larger photo: ${item.title}, ${item.location}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                width={800}
                height={520}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent opacity-85 transition-opacity group-hover:opacity-100" />
              <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </div>
              <div className="absolute right-5 bottom-4 left-5 text-white">
                <span className="inline-block rounded-full bg-gold-500/95 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-navy-950 uppercase">
                  {item.category}
                </span>
                <h3 className="font-display mt-1.5 text-lg font-bold leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-white/85">{item.location}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox <dialog> */}
      <dialog
        ref={dialogRef}
        aria-label={activeItem ? `${activeItem.title} preview` : "Gallery lightbox"}
        onClose={() => setActiveIndex(null)}
        onClick={handleDialogClick}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {activeItem && activeIndex !== null && (
          <div className="relative w-[min(94vw,60rem)] overflow-hidden rounded-[26px] bg-navy-950 text-white shadow-2xl">
            <img
              src={activeItem.image}
              alt={activeItem.alt}
              className="max-h-[75dvh] w-full object-contain bg-navy-950"
            />
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg hover:bg-gold-400"
              autoFocus
            >
              <X className="h-5 w-5" />
            </button>
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-navy-950/70 text-white border border-white/25 backdrop-blur-sm hover:bg-teal-600"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-navy-950/70 text-white border border-white/25 backdrop-blur-sm hover:bg-teal-600"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-gold-300 uppercase">
                  {activeItem.category}
                </p>
                <p className="font-display text-lg font-bold">
                  {activeItem.title}
                </p>
                <p className="text-xs text-slate-300">{activeItem.location}</p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-teal-300">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

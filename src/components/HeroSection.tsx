"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Compass,
  MapPin,
  Search,
  Users,
} from "lucide-react";
import { DESTINATIONS, HERO_SLIDES } from "@/data/travelData";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "./BrandMotifs";

interface HeroSectionProps {
  onQuickSearch?: (destination: string, category: string) => void;
}

export function HeroSection({ onQuickSearch }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2 Travellers");
  const [tripType, setTripType] = useState("Family Tour Packages");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const goPrev = () =>
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  const goNext = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  const handlePlanSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onQuickSearch) {
      onQuickSearch(destination, tripType);
    }
    const target = document.getElementById("packages");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const quickWhatsAppUrl = getWhatsAppUrl(
    `Hello Yatra Pulse! I'm planning a trip.\n` +
      `Destination: ${destination || "Open to suggestions"}\n` +
      `Trip Type: ${tripType}\n` +
      `Travel Date: ${travelDate || "Flexible"}\n` +
      `Travellers: ${travellers}\n` +
      `Please share customized options.`
  );

  return (
    <section
      id="home"
      aria-label="Hero Banner"
      className="relative flex min-h-[calc(100svh-80px)] flex-col justify-between overflow-hidden bg-navy-950"
    >
      {/* Background Cinematic Slider */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={!isActive}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              fetchPriority={index === 0 ? "high" : "low"}
              loading={index === 0 ? "eager" : "lazy"}
              className={`h-full w-full object-cover transition-transform duration-[6500ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/38 to-navy-950/88" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/60 via-transparent to-navy-950/35" />
          </div>
        );
      })}

      {/* Slide Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous destination slide"
        className="absolute top-[42%] left-4 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy-950/30 p-3 text-white backdrop-blur-sm transition-all hover:border-gold-400 hover:bg-navy-900/70 md:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next destination slide"
        className="absolute top-[42%] right-4 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy-950/30 p-3 text-white backdrop-blur-sm transition-all hover:border-gold-400 hover:bg-navy-900/70 md:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-5 pt-16 pb-10 text-center sm:px-6 lg:pt-20 lg:pb-12">
        <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-gold-400/45 bg-navy-950/50 px-4 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-teal-400" aria-hidden="true" />
          <span className="text-xs font-bold tracking-[0.2em] text-gold-300 uppercase sm:text-[13px]">
            {SITE_CONFIG.tagline}
          </span>
        </div>

        <h1 className="font-display max-w-5xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl">
          Explore India.{" "}
          <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-teal-300 bg-clip-text text-transparent">
            Discover the World.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow sm:text-lg md:text-[19px]">
          {SITE_CONFIG.heroSubheading}
        </p>

        {/* Primary CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#packages"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-8 py-3.5 text-sm font-extrabold text-navy-950 shadow-xl shadow-gold-900/30 transition-all hover:-translate-y-0.5 hover:from-gold-300 hover:to-gold-400 sm:text-base"
          >
            <Compass className="h-5 w-5" />
            <span>Explore Packages</span>
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/12 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-600/80 sm:text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Active Slide Caption + Indicators */}
        <div className="mt-7 flex flex-col items-center gap-3">
          <p className="text-xs font-medium tracking-wider text-teal-200 uppercase sm:text-sm">
            {HERO_SLIDES[activeSlide].caption} —{" "}
            <span className="text-white/80 normal-case tracking-normal">
              {HERO_SLIDES[activeSlide].subCaption}
            </span>
          </p>
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeSlide
                    ? "w-9 bg-gold-400"
                    : "w-2.5 bg-white/45 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Elevated Travel Search / Booking Interface */}
      <div className="relative z-20 mx-auto w-full max-w-[1260px] px-4 pb-10 sm:px-6 lg:pb-16">
        <search>
          <form
            onSubmit={handlePlanSearch}
            aria-label="Quick trip planner"
            className="rounded-3xl border border-white/25 bg-white/95 p-4 shadow-2xl shadow-navy-950/35 backdrop-blur-xl sm:p-5 lg:p-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.15fr_1.25fr_0.95fr_0.95fr_auto] lg:items-end">
              {/* Destination */}
              <div className="min-w-0">
                <label
                  htmlFor="hero-destination"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-navy-900 uppercase"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                  <span>Destination</span>
                </label>
                <select
                  id="hero-destination"
                  name="destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="h-12 w-full rounded-xl border border-navy-900/15 bg-canvas px-3.5 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                >
                  <option value="">All Destinations</option>
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name} ({d.region})
                    </option>
                  ))}
                </select>
              </div>

              {/* Package Type */}
              <div className="min-w-0">
                <label
                  htmlFor="hero-trip-type"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-navy-900 uppercase"
                >
                  <Compass className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                  <span>Package Type</span>
                </label>
                <select
                  id="hero-trip-type"
                  name="tripType"
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className="h-12 w-full rounded-xl border border-navy-900/15 bg-canvas px-3.5 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                >
                  <option value="All">All Categories</option>
                  <option value="Family Tour Packages">Family Tour Packages</option>
                  <option value="Honeymoon Packages">Honeymoon Packages</option>
                  <option value="Adventure Tours">Adventure Tours</option>
                  <option value="Weekend Getaways">Weekend Getaways</option>
                  <option value="Group Tours">Group Tours</option>
                  <option value="Domestic Holidays">Domestic Holidays</option>
                  <option value="International Holidays">International Holidays</option>
                </select>
              </div>

              {/* Travel Date */}
              <div className="min-w-0">
                <label
                  htmlFor="hero-date"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-navy-900 uppercase"
                >
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                  <span>Travel Date</span>
                </label>
                <input
                  id="hero-date"
                  name="travelDate"
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="h-12 w-full rounded-xl border border-navy-900/15 bg-canvas px-3 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>

              {/* Travellers */}
              <div className="min-w-0">
                <label
                  htmlFor="hero-travellers"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-navy-900 uppercase"
                >
                  <Users className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                  <span>Travellers</span>
                </label>
                <select
                  id="hero-travellers"
                  name="travellers"
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="h-12 w-full rounded-xl border border-navy-900/15 bg-canvas px-3 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                >
                  <option value="1 Traveller">1 Traveller</option>
                  <option value="2 Travellers">2 Travellers</option>
                  <option value="3–4 Travellers">3–4 Travellers</option>
                  <option value="5–8 Travellers">5–8 Travellers</option>
                  <option value="Group (9+)">Group (9+)</option>
                </select>
              </div>

              {/* Search / Quote CTA */}
              <div className="flex gap-2 sm:col-span-2 lg:col-span-1">
                <button
                  type="submit"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 text-sm font-bold whitespace-nowrap text-white shadow-md transition-all hover:bg-teal-600 lg:flex-none"
                >
                  <Search className="h-4 w-4 shrink-0" />
                  <span>Find Trips</span>
                </button>
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send trip plan directly on WhatsApp"
                  title="Send this trip plan on WhatsApp"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1fa855] text-white shadow-md transition-all hover:bg-[#168f45]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </form>
        </search>
      </div>
    </section>
  );
}

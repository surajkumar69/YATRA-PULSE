"use client";

import React, { useState } from "react";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { StatsStrip } from "./StatsStrip";
import { AboutSection } from "./AboutSection";
import { DestinationsSection } from "./DestinationsSection";
import { PackagesSection } from "./PackagesSection";
import { ServicesSection } from "./ServicesSection";
import { WhyChooseSection } from "./WhyChooseSection";
import { GallerySection } from "./GallerySection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import type { PackageCategory } from "@/data/travelData";

export function HomeClient() {
  const [searchDestination, setSearchDestination] = useState("");
  const [activeCategory, setActiveCategory] = useState<"All" | PackageCategory>("All");

  const handleHeroSearch = (destination: string, category: string) => {
    setSearchDestination(destination);
    setActiveCategory((category as "All" | PackageCategory) || "All");
  };

  const handleClearSearch = () => {
    setSearchDestination("");
    setActiveCategory("All");
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-canvas">
      <Header />
      <main id="main-content">
        <HeroSection onQuickSearch={handleHeroSearch} />
        <StatsStrip />
        <AboutSection />
        <DestinationsSection />
        <PackagesSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          destinationFilter={searchDestination}
          onClearDestinationFilter={handleClearSearch}
        />
        <ServicesSection />
        <WhyChooseSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Car,
  Compass,
  Globe,
  Headphones,
  Heart,
  Map,
  Mountain,
  Sparkles,
  Users,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/travelData";
import { getWhatsAppUrl } from "@/config/site";
import { PulseDivider } from "./BrandMotifs";

const SERVICE_ICONS: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  map: Map,
  globe: Globe,
  users: Users,
  heart: Heart,
  mountain: Mountain,
  compass: Compass,
  sparkles: Sparkles,
  building: Building2,
  car: Car,
  headset: Headphones,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="font-display text-lg font-semibold italic text-teal-600">
                What We Offer
              </span>
              <PulseDivider tone="teal" />
            </div>
            <h2
              id="services-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl"
            >
              Our Travel Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Comprehensive holiday planning and on-ground assistance designed so
            you can focus purely on the joy of travel.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: (idx % 5) * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-navy-900/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-xl hover:shadow-navy-900/10"
              >
                <div className="relative h-36 overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.alt}
                    width={480}
                    height={300}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-navy-900 shadow-md transition-colors group-hover:bg-gold-400 group-hover:text-navy-950">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="absolute top-3 right-3 text-[11px] font-bold text-white/90 drop-shadow">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-lg font-bold leading-snug text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {service.description}
                  </p>
                  <a
                    href={getWhatsAppUrl(
                      `Hello Yatra Pulse! I'd like to enquire about your "${service.title}" service.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-teal-700 transition-colors hover:text-navy-900"
                  >
                    <span>Enquire Now</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

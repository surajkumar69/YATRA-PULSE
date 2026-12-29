"use client";

import React from "react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "./BrandMotifs";

export function FloatingWhatsApp() {
  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-5 sm:bottom-5">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${SITE_CONFIG.brandName} on WhatsApp (${SITE_CONFIG.contact.whatsappDisplay})`}
        title={`Chat on WhatsApp (${SITE_CONFIG.contact.whatsappDisplay})`}
        className="animate-wa-pulse group inline-flex h-13 w-13 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white shadow-2xl shadow-green-950/35 transition-all duration-300 hover:w-auto hover:px-5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        <span className="hidden text-sm font-bold whitespace-nowrap group-hover:inline">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
}

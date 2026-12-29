import React from "react";
import { Globe, MapPin, Share2 } from "lucide-react";
import { DESTINATIONS, SERVICES } from "@/data/travelData";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "./BrandMotifs";

const QUICK_NAV = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Destinations", href: "#destinations" },
  { label: "Tour Packages", href: "#packages" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact Us", href: "#contact" },
] as const;

export function Footer() {
  const popularDestinations = DESTINATIONS.slice(0, 7);
  const keyServices = SERVICES.slice(0, 6);

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex rounded-2xl bg-white px-4 py-2.5 shadow-lg"
              aria-label={SITE_CONFIG.brandName}
            >
              <img
                src="/images/yatra-pulse-logo.png"
                alt="Yatra Pulse — The Heartbeat of Travel"
                width={200}
                height={66}
                loading="lazy"
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="mt-4 text-xs font-extrabold tracking-[0.2em] text-gold-400 uppercase">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Your trusted travel partner in Bidhannagar, West Bengal. Offering
              customized domestic and international holidays, thoughtful
              itineraries, and reliable travel assistance across India.
            </p>

            {/* Social Media Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {SITE_CONFIG.socialLinks
                .filter((s) => s.enabled)
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE_CONFIG.brandName} on ${social.label}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-teal-400 hover:bg-teal-600/30 hover:text-white"
                  >
                    <Share2 className="h-3.5 w-3.5 text-gold-400" />
                    <span>{social.label}</span>
                  </a>
                ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-gold-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Popular Destinations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popularDestinations.map((dest) => (
                <li key={dest.id}>
                  <a
                    href="#destinations"
                    className="text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {dest.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {keyServices.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_CONFIG.location.displayAddress}</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <span>{SITE_CONFIG.location.serviceCoverage}</span>
              </li>
            </ul>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-4 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#178f47]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{SITE_CONFIG.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All
            rights reserved.
          </p>
          <p className="text-slate-500">
            Crafted for seamless domestic &amp; international journeys —{" "}
            <span className="text-teal-300">{SITE_CONFIG.tagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

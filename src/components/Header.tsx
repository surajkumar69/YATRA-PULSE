"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "./BrandMotifs";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Destinations", href: "#destinations" },
  { label: "Tour Packages", href: "#packages" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
] as const;

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [isStuck, setIsStuck] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsStuck(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header-sticky ${isStuck ? "is-stuck" : ""}`}
    >
      <div className="site-header-inner">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500 rounded-lg"
            aria-label={`${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`}
          >
            <img
              src="/images/yatra-pulse-logo.png"
              alt="Yatra Pulse — The Heartbeat of Travel"
              width={210}
              height={70}
              className="h-12 w-auto sm:h-14 object-contain mix-blend-multiply"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-2 text-[14px] font-semibold text-navy-900 transition-colors hover:text-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500 rounded whitespace-nowrap after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gold-500 after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Actions — WhatsApp prominent, no Call button until client provides number */}
          <div className="flex items-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1fa855] to-[#128c45] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-green-900/15 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-900/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-900/15 bg-white text-navy-900 transition-colors hover:border-teal-500 hover:bg-teal-50 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="presentation"
        >
          <div
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="absolute top-0 right-0 flex h-dvh w-[min(86vw,340px)] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-navy-900/10 px-5 py-4">
              <img
                src="/images/yatra-pulse-logo.png"
                alt="Yatra Pulse"
                width={170}
                height={57}
                className="h-11 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/10 text-navy-900 hover:bg-teal-50"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold text-navy-900 transition-colors hover:bg-teal-50 hover:text-teal-700"
                >
                  <span>{link.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="border-t border-navy-900/10 bg-canvas p-5 space-y-3">
              <p className="text-xs font-medium text-slate-600">
                {SITE_CONFIG.location.displayAddress}
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1fa855] to-[#128c45] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-900/20"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Chat on WhatsApp</span>
              </a>
              <p className="text-center text-xs text-slate-500">
                {SITE_CONFIG.contact.whatsappDisplay}
              </p>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

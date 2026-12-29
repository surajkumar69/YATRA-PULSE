"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Compass,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { DESTINATIONS } from "@/data/travelData";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";
import { PulseDivider, WhatsAppIcon } from "./BrandMotifs";

interface EnquiryFormData {
  fullName: string;
  phone: string;
  email: string;
  destination: string;
  travelDate: string;
  travellers: string;
  message: string;
}

const INITIAL_FORM: EnquiryFormData = {
  fullName: "",
  phone: "",
  email: "",
  destination: "",
  travelDate: "",
  travellers: "2",
  message: "",
};

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<EnquiryFormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [lastWhatsAppLink, setLastWhatsAppLink] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error state promptly as user corrects a field
    if (e.target.getAttribute("aria-invalid") === "true" && e.target.validity.valid) {
      e.target.setAttribute("aria-invalid", "false");
    }
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const isValid = e.target.validity.valid;
    e.target.setAttribute("aria-invalid", isValid ? "false" : "true");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const invalidField = form.querySelector<HTMLElement>(":invalid");
      form.querySelectorAll<HTMLElement>("input, select, textarea").forEach((el) => {
        if ("validity" in el) {
          const valid = (el as HTMLInputElement).validity.valid;
          el.setAttribute("aria-invalid", valid ? "false" : "true");
        }
      });
      setStatusMessage("Please review the highlighted fields and try again.");
      invalidField?.focus();
      return;
    }

    const summary =
      `Hello Yatra Pulse! New Trip Enquiry:\n` +
      `Name: ${formData.fullName}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Destination: ${formData.destination}\n` +
      `Preferred Date: ${formData.travelDate || "Flexible"}\n` +
      `Travellers: ${formData.travellers}\n` +
      `Message: ${formData.message || "Please share package options."}`;

    setLastWhatsAppLink(getWhatsAppUrl(summary));
    setSubmitted(true);
    setStatusMessage(
      `Thank you, ${formData.fullName}. Your enquiry details are ready to send on WhatsApp to Yatra Pulse.`
    );
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmitted(false);
    setStatusMessage("");
    formRef.current?.reset();
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-navy-mesh relative overflow-hidden py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Business Details */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-xs font-bold tracking-[0.2em] text-gold-300 uppercase">
                Get In Touch
              </span>
              <PulseDivider tone="gold" />
            </div>

            <h2
              id="contact-heading"
              className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Let&apos;s Plan Your Next Journey!
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">
              Whether you&apos;re dreaming of misty Darjeeling mornings, a
              Kashmir family escape, a relaxing honeymoon, or an international
              getaway, share your travel plan and we&apos;ll help craft it.
            </p>

            <div className="mt-8 space-y-5">
              {/* Brand & Location */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-teal-300 uppercase">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-200">
                    {SITE_CONFIG.location.displayAddress}
                  </p>
                </div>
              </div>

              {/* Service Coverage */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-300">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-teal-300 uppercase">
                    Service Coverage
                  </p>
                  <p className="mt-0.5 text-sm text-slate-200">
                    {SITE_CONFIG.location.serviceCoverage} &amp; International
                    Holiday Assistance
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1fa855]/20 text-[#4ade80]">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-teal-300 uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-base font-bold text-white transition-colors hover:text-gold-300"
                  >
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </a>
                </div>
              </div>

              {/* Calling number intentionally rendered only once configured */}
              {SITE_CONFIG.contact.callingNumber && (
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-teal-300 uppercase">
                      Call Us
                    </p>
                    <a
                      href={`tel:${SITE_CONFIG.contact.callingNumber}`}
                      className="mt-0.5 inline-block text-base font-bold text-white hover:text-gold-300"
                    >
                      {SITE_CONFIG.contact.callingDisplay ||
                        SITE_CONFIG.contact.callingNumber}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-9">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#1fa855] to-[#128c45] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-green-950/40 transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Enquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] border border-white/15 bg-white/[0.07] p-6 shadow-2xl backdrop-blur-md sm:p-9 lg:p-10">
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Send a Travel Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Fields marked with <span className="text-gold-300">*</span> are
                required.
              </p>

              {/* Polite Live Region for accessible feedback */}
              <div
                aria-live="polite"
                role="status"
                className="visually-hidden"
              >
                {statusMessage}
              </div>

              {submitted ? (
                <div className="mt-7 rounded-2xl border border-teal-400/40 bg-teal-950/60 p-6 text-center sm:p-8">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-teal-300" />
                  <h4 className="font-display mt-4 text-2xl font-bold text-white">
                    Enquiry Ready, {formData.fullName}!
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-200">
                    Your details for{" "}
                    <strong className="text-gold-300">
                      {formData.destination}
                    </strong>{" "}
                    are formatted and ready. Click below to start your
                    conversation directly with Yatra Pulse on WhatsApp for the
                    fastest response.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={lastWhatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#178f47]"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-7 space-y-5"
                  aria-labelledby="contact-heading"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-xs font-bold tracking-wider text-slate-200 uppercase"
                      >
                        Full Name <span className="text-gold-300">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="fullName"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        aria-invalid="false"
                        value={formData.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Your full name"
                        className="form-control-dark h-12 w-full rounded-xl border border-white/20 bg-navy-950/45 px-4 text-sm text-white placeholder-slate-400 transition-colors focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/25"
                      />
                      <p className="field-error-msg">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Please enter your full name.</span>
                      </p>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="mb-1.5 block text-xs font-bold tracking-wider text-slate-200 uppercase"
                      >
                        Phone Number <span className="text-gold-300">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        pattern="[+\d\s\-()]{8,16}"
                        aria-invalid="false"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 98765 43210"
                        className="form-control-dark h-12 w-full rounded-xl border border-white/20 bg-navy-950/45 px-4 text-sm text-white placeholder-slate-400 transition-colors focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/25"
                      />
                      <p className="field-error-msg">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Enter a valid phone number (8–16 digits).</span>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="mb-1.5 block text-xs font-bold tracking-wider text-slate-200 uppercase"
                      >
                        Email Address <span className="text-gold-300">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        aria-invalid="false"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="you@example.com"
                        className="form-control-dark h-12 w-full rounded-xl border border-white/20 bg-navy-950/45 px-4 text-sm text-white placeholder-slate-400 transition-colors focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/25"
                      />
                      <p className="field-error-msg">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Enter a valid email address (e.g. you@example.com).</span>
                      </p>
                    </div>

                    {/* Destination */}
                    <div>
                      <label
                        htmlFor="enquiry-destination"
                        className="mb-1.5 block text-xs font-bold tracking-wider text-slate-200 uppercase"
                      >
                        Destination <span className="text-gold-300">*</span>
                      </label>
                      <input
                        id="enquiry-destination"
                        name="destination"
                        type="text"
                        list="destination-options"
                        required
                        aria-invalid="false"
                        value={formData.destination}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g., Kashmir, Darjeeling, Bali"
                        className="form-control-dark h-12 w-full rounded-xl border border-white/20 bg-navy-950/45 px-4 text-sm text-white placeholder-slate-400 transition-colors focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/25"
                      />
                      <datalist id="destination-options">
                        {DESTINATIONS.map((d) => (
                          <option key={d.id} value={d.name} />
                        ))}
                      </datalist>
                      <p className="field-error-msg">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Please tell us where you&apos;d like to travel.</span>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Travel Date */}
                    <div>
                      <label
                        htmlFor="enquiry-date"
                        className="mb-1.5 block text-xs font-bold tracking-wider text-slate-200 uppercase"
                      >
                        Travel Date
                      </label>
                      <input
                        id="enquiry-date"
                        name="travelDate"
                        type="date"
                        value={formData.travelDate}
                        onChange={handleChange}
                        className="h-12 w-full rounded-xl border border-white/20 bg-navy-950/45 px-4 text-sm text-white transition-colors focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/25 [color-scheme:dark]"
                      />
                    </div>

                    {/* Number of Travellers */}
                    <div>
                      <label
                        htmlFor="enquiry-travellers"
                        className="mb-1.5 block text-xs font-bold tracking-wider text-slate-200 uppercase"
                      >
                        Number of Travellers{" "}
                        <span className="text-gold-300">*</span>
                      </label>
                      <input
                        id="enquiry-travellers"
                        name="travellers"
                        type="number"
                        min={1}
                        max={200}
                        required
                        inputMode="numeric"
                        aria-invalid="false"
                        value={formData.travellers}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="form-control-dark h-12 w-full rounded-xl border border-white/20 bg-navy-950/45 px-4 text-sm text-white transition-colors focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/25"
                      />
                      <p className="field-error-msg">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Enter at least 1 traveller.</span>
                      </p>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="mb-1.5 block text-xs font-bold tracking-wider text-slate-200 uppercase"
                    >
                      Message &amp; Preferences
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your preferred duration, hotel style, special occasion, or questions..."
                      className="w-full resize-y rounded-xl border border-white/20 bg-navy-950/45 px-4 py-3 text-sm text-white placeholder-slate-400 transition-colors focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/25"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-8 text-sm font-extrabold text-navy-950 shadow-xl shadow-navy-950/30 transition-all hover:-translate-y-0.5 hover:from-gold-300 hover:to-gold-400 sm:text-base"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

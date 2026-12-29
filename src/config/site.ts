export const SITE_CONFIG = {
  brandName: "Yatra Pulse",
  domainLabel: "YatraPulse.com",
  siteUrl: "https://yatrapulse.com",
  tagline: "The Heartbeat of Travel",
  heroHeading: "Explore India. Discover the World.",
  heroSubheading:
    "Your Journey, Our Passion. Experience unforgettable destinations, incredible adventures and seamless travel experiences with Yatra Pulse.",
  location: {
    city: "Bidhannagar",
    district: "Darjeeling District",
    state: "West Bengal",
    country: "India",
    // TODO: Client must confirm the complete 6-digit PIN code (draft note provided: 73446) before publishing.
    pinCode: "",
    displayAddress: "Bidhannagar, Darjeeling District, West Bengal, India",
    serviceCoverage: "All India Tourism",
  },
  contact: {
    whatsappDisplay: "+91 9711627674",
    whatsappNumber: "919711627674",
    // Leave empty until the client supplies a dedicated calling number.
    // While empty, no "Call Now" button or tel: link is displayed anywhere on the site.
    callingNumber: "",
    callingDisplay: "",
    // Leave empty or update once client provides business email address.
    email: "",
  },
  // Configure real social profile URLs before launch.
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com", enabled: true },
    { label: "Facebook", href: "https://facebook.com", enabled: true },
    { label: "YouTube", href: "https://youtube.com", enabled: true },
  ],
  copyrightYear: 2026,
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`;
  if (!message) {
    return `${base}?text=${encodeURIComponent(
      `Hello Yatra Pulse! I would like to plan a trip and learn more about your tour packages.`
    )}`;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}

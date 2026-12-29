import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#002050",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Yatra Pulse | The Heartbeat of Travel — India & International Tours",
    template: "%s | Yatra Pulse",
  },
  description:
    "Explore India and discover the world with Yatra Pulse. Based in Bidhannagar, Darjeeling District, West Bengal, we offer customized domestic & international tour packages, honeymoon getaways, family holidays, and complete travel assistance.",
  keywords: [
    "Yatra Pulse",
    "The Heartbeat of Travel",
    "travel agency Bidhannagar",
    "travel agency Darjeeling District",
    "West Bengal tour operator",
    "All India tourism",
    "Darjeeling tour packages",
    "Sikkim tour packages",
    "Kashmir tour packages",
    "Kerala honeymoon packages",
    "international tour packages India",
    "customized holiday packages",
  ],
  authors: [{ name: SITE_CONFIG.brandName }],
  creator: SITE_CONFIG.brandName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: "Yatra Pulse | Explore India. Discover the World.",
    description:
      "Your Journey, Our Passion. Customized domestic & international tour packages and personalized travel assistance from Bidhannagar, West Bengal.",
    images: [
      {
        url: "/images/hero/hero-himalayas.jpg",
        width: 1280,
        height: 720,
        alt: "Yatra Pulse — The Heartbeat of Travel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yatra Pulse | The Heartbeat of Travel",
    description:
      "Customized India & international holidays with personalized WhatsApp travel assistance.",
    images: ["/images/hero/hero-himalayas.jpg"],
  },
  icons: {
    icon: "/images/yatra-pulse-logo.png",
    shortcut: "/images/yatra-pulse-logo.png",
    apple: "/images/yatra-pulse-logo.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_CONFIG.brandName,
    slogan: SITE_CONFIG.tagline,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/images/yatra-pulse-logo.png`,
    image: `${SITE_CONFIG.siteUrl}/images/hero/hero-himalayas.jpg`,
    areaServed: "IN",
    telephone: SITE_CONFIG.contact.callingNumber || undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.state,
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`,
      availableLanguage: ["English", "Hindi", "Bengali"],
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="font-sans antialiased selection:bg-teal-100 selection:text-navy-950">
        <a
          href="#main-content"
          className="visually-hidden fixed top-3 left-3 z-[100] rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white shadow-xl"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}

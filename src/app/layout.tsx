import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ClientEffects from "@/components/ClientEffects";
import ChatWidget from "@/components/ChatWidget";
import {
  ADSENSE_CLIENT,
  OWNER_EMAIL,
  OWNER_NAME,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";
import AmazonClickTracker from "./AmazonClickTracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// NOTE: Never declare a global canonical in RootLayout; each route defines its own self-referential canonical.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Simulate telescope magnification, true field of view, exit pupil, and apparent planetary size before buying optics. Read tested Celestron, Sky-Watcher, ZWO, and Meade gear reviews.",
  other: {
    "google-adsense-account": ADSENSE_CLIENT,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_DOMAIN,
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Interactive telescope magnification and eyepiece field of view simulator paired with verified astronomy hardware comparisons for US stargazers.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_DOMAIN} — Optical View Simulator & Telescope Guides`,
    description:
      "Calculate magnification, TFOV, Dawes' limit, and apparent size of Saturn, Jupiter, Mars, and M42 across real telescopes.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "en-US",
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    email: OWNER_EMAIL,
    founder: {
      "@type": "Person",
      name: OWNER_NAME,
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#18181a] text-[#f5f5f7] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <SmoothScroll />
        <ClientEffects />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
              <AmazonClickTracker />
      </body>
    </html>
  );
}

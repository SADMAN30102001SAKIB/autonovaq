import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Google_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { site } from "@/lib/site";

// Google Sans, Bengali subset only (unicode-range), so English pages never download it
const bangla = Google_Sans({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bn",
  display: "swap",
  preload: false,
});

// Editorial serif for the cinematic intro headline (Latin only)
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AutoNovaQ · Your whole business, on one AI platform",
    template: "%s · AutoNovaQ",
  },
  description: site.description,
  applicationName: "AutoNovaQ",
  keywords: [
    "AutoNovaQ",
    "ecommerce Bangladesh",
    "inventory management",
    "courier automation",
    "Facebook ad automation",
    "AI chatbot Bangla",
    "serverless ecommerce",
    "Cloudflare edge hosting",
    "HRM CRM accounting software Bangladesh",
    "ই-কমার্স ওয়েবসাইট",
    "ইনভেন্টরি ম্যানেজমেন্ট",
  ],
  openGraph: {
    type: "website",
    siteName: "AutoNovaQ",
    url: site.url,
    title: "AutoNovaQ · Your whole business, on one AI platform",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "AutoNovaQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoNovaQ · Your whole business, on one AI platform",
    description: site.description,
    images: ["/og.png"],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AutoNovaQ",
  url: site.url,
  logo: `${site.url}/icon.png`,
  sameAs: [site.social.facebook, site.social.youtube, site.social.linkedin],
  contactPoint: { "@type": "ContactPoint", telephone: "+8801648234724", contactType: "sales", areaServed: "BD", availableLanguage: ["en", "bn"] },
};

// Runs before first paint: applies the saved theme and the page language, so nothing flashes.
const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('anq-theme');d.dataset.theme=t==='light'?'light':'dark';var p=location.pathname;d.lang=(p==='/bn'||p.indexOf('/bn/')===0)?'bn':'en';}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable} ${bangla.variable} ${display.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.grow-bar,.grow-col{transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-fg px-4 py-2 text-[14px] font-medium text-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}

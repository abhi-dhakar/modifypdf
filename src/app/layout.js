import "./globals.css";
import AppShell from "@/components/AppShell";
import CookieConsent from "@/components/CookieConsent";
import Script from "next/script";

// ---------------------------------------------------------------------------
// Viewport
// ---------------------------------------------------------------------------
export const viewport = {
  themeColor: "#355872",
  width: "device-width",
  initialScale: 1,
  // NOTE: maximumScale intentionally omitted — blocking zoom is an a11y violation
};

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------
const BASE_URL = "https://www.modifypdf.in";

export const metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "ModifyPDF — Free PDF Tools Online",
    template: "%s — ModifyPDF",
  },

  description:
    "Free online PDF tools. Merge, split, compress, convert, rotate PDF files instantly. No sign-up, no watermark, no limits.",

  keywords: [
    "pdf tools",
    "merge pdf",
    "split pdf",
    "compress pdf",
    "pdf to word",
    "word to pdf",
    "jpg to pdf",
    "pdf to jpg",
    "rotate pdf",
    "free pdf tools online",
    "pdf converter",
    "online pdf editor",
    "pdf tools india",
  ],

  alternates: {
    canonical: BASE_URL,
  },

  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },

  openGraph: {
    title: "ModifyPDF — Free PDF Tools Online",
    description:
      "Merge, split, compress, convert PDF files for free. No sign-up required.",
    url: BASE_URL,
    siteName: "ModifyPDF",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ModifyPDF - Free Online PDF Tools",
      },
    ],
    type: "website",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "ModifyPDF — Free PDF Tools Online",
    description: "Merge, split, compress, convert PDF files for free.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },

  manifest: "/site.webmanifest",
};

// ---------------------------------------------------------------------------
// JSON-LD Structured Data
// ---------------------------------------------------------------------------
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ModifyPDF",
  url: BASE_URL,
  description:
    "Free online PDF tools. Merge, split, compress, convert, rotate PDF files instantly.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/blog?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ModifyPDF",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/android-chrome-512x512.png`,
    width: 512,
    height: 512,
  },
  sameAs: [],
};

// ---------------------------------------------------------------------------
// Environment variables
// ---------------------------------------------------------------------------
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

// ---------------------------------------------------------------------------
// Root Layout
// ---------------------------------------------------------------------------
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900 antialiased">
        {/* ----------------------------------------------------------------
            SCRIPT LOADING ORDER (critical for GA consent compliance):

            1. ga-consent-default  — beforeInteractive — sets consent=denied
               BEFORE any GA network request fires. Defines its own gtag queue
               so it works even before gtag/js loads.

            2. gtag/js loader      — afterInteractive  — loads GA library

            3. google-analytics    — afterInteractive  — calls gtag('config')
               + wires the consent-change event listener so future accept/reject
               updates GA consent state in real time.

            4. adsense             — lazyOnload        — lowest priority
        ---------------------------------------------------------------- */}

        {/*
          STEP 1 — Consent default (beforeInteractive = runs before hydration,
          before gtag/js network request).

          We define our own minimal gtag queue here so the consent default
          is pushed BEFORE the real gtag function is available. When gtag/js
          loads, it will read this queue and honour the consent state.
        */}
        {GA_ID && (
          <Script id="ga-consent-default" strategy="beforeInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}

              // Always default to denied — user must explicitly accept
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                wait_for_update: 500
              });
            `}
          </Script>
        )}

        {/* STEP 2 — Load the GA library (deferred until interactive) */}
        {GA_ID && (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
        )}

        {/*
          STEP 3 — GA config + consent event listener.
          Runs after gtag/js is loaded, so gtag() is fully available here.
          Checks localStorage for existing consent (returning visitors)
          and wires up the event listener for new consent decisions.
        */}
        {GA_ID && (
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });

              // Returning visitor: apply stored consent immediately
              (function() {
                var stored = localStorage.getItem('cookie-consent');
                if (stored === 'accepted') {
                  gtag('consent', 'update', {
                    analytics_storage: 'granted',
                    ad_storage: 'granted'
                  });
                }
              })();

              // New decision: listen for CookieConsent component events
              window.addEventListener('cookie-consent-change', function(e) {
                var granted = e.detail.consent === 'accepted';
                gtag('consent', 'update', {
                  analytics_storage: granted ? 'granted' : 'denied',
                  ad_storage:        granted ? 'granted' : 'denied'
                });
              });
            `}
          </Script>
        )}

        {/* STEP 4 — AdSense (lowest priority, lazy) */}
        {ADSENSE_ID && (
          <Script
            id="adsense"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
            strategy="lazyOnload"
            crossOrigin="anonymous"
          />
        )}

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        {/* Accessibility: Skip to main content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4
                     focus:z-[100] focus:bg-white focus:text-blue-700 focus:px-4
                     focus:py-2 focus:rounded-lg focus:shadow-lg focus:font-semibold
                     focus:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Skip to main content
        </a>

        <AppShell>{children}</AppShell>

        <CookieConsent />
      </body>
    </html>
  );
}

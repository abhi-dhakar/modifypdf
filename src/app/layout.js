import "./globals.css";
import AppShell from "@/components/AppShell";
import CookieConsent from "@/components/CookieConsent";
import Script from "next/script";
import { Inter, Sora } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

// ---------------------------------------------------------------------------
// Viewport
// ---------------------------------------------------------------------------
export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

// ---------------------------------------------------------------------------
// Metadata – site-wide defaults (page-level metadata overrides these)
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
    "lock pdf",
    "unlock pdf",
    "add watermark pdf",
    "free pdf tools online",
    "pdf converter",
    "online pdf editor",
    "pdf tools india",
  ],

  authors: [{ name: "ModifyPDF", url: BASE_URL }],
  creator: "ModifyPDF",
  publisher: "ModifyPDF",
  category: "Utilities",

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
        url: "/og-image.png",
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
    images: ["/og-image.png"],
    creator: "@modifypdf",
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
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
// JSON-LD Structured Data – helps Google understand the site + show sitelinks
// ---------------------------------------------------------------------------
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ModifyPDF",
  url: BASE_URL,
  description:
    "Free online PDF tools. Merge, split, compress, convert, rotate PDF files instantly.",
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: "ModifyPDF",
    url: BASE_URL,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/blog?search={search_term_string}`,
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
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      {/*
        Body background:
        - Homepage uses bg-white (handled by the page itself)
        - Tool pages use bg-gray-100 (set by AppShell inner content area)
      */}
      <body className="bg-white text-gray-900">
        <Script id="set-js-class" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js');`}
        </Script>

        {/* ── GA Consent Mode v2 — correct loading order ── */}

        {/* STEP 1: Set consent=denied BEFORE GA loads */}
        {GA_ID && (
          <Script id="ga-consent-default" strategy="beforeInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                wait_for_update: 500
              });
            `}
          </Script>
        )}

        {/* STEP 2: Load GA library */}
        {GA_ID && (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
        )}

        {/* STEP 3: GA config + consent event listener */}
        {GA_ID && (
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });

              (function() {
                var stored = localStorage.getItem('cookie-consent');
                if (stored === 'accepted') {
                  gtag('consent', 'update', {
                    analytics_storage: 'granted',
                    ad_storage: 'granted'
                  });
                }
              })();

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

        {/* STEP 4: AdSense — lowest priority */}
        {ADSENSE_ID && (
          <Script
            id="adsense"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
            strategy="lazyOnload"
            crossOrigin="anonymous"
          />
        )}

        {/* JSON-LD – Organization + WebSite */}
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

        {/* Skip to main content – accessibility + crawlability */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4
                     focus:z-[100] focus:bg-white focus:text-red-600 focus:px-4
                     focus:py-2 focus:rounded-lg focus:shadow-lg focus:font-semibold
                     focus:text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Skip to main content
        </a>

        <AppShell>{children}</AppShell>

        <CookieConsent />
      </body>
    </html>
  );
}

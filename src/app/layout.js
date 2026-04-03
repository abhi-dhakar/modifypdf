// src/app/layout.js
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import Script from "next/script";

// ✅ FIXED: Removed maximumScale: 1 (blocks zoom = accessibility violation)
export const viewport = {
  themeColor: "#355872",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: {
    default: "ModifyPDF — Free PDF Tools Online",
    template: "%s — ModifyPDF",
  },
  description:
    "Free online PDF tools. Merge, split, compress, convert, rotate PDF files instantly. No sign-up, no watermark, no limits.",

  verification: {
    google: "PuGw_CntDTpfFe--4px7MrW36rnZxp7cVjwKhn4e9sk",
  },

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

  metadataBase: new URL("https://www.modifypdf.in"),

  openGraph: {
    title: "ModifyPDF — Free PDF Tools Online",
    description:
      "Merge, split, compress, convert PDF files for free. No sign-up required.",
    url: "https://www.modifypdf.in",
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
    googleBot: { index: true, follow: true },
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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900 antialiased">
        {/* ✅ Accessibility: Skip to main content link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4
                     focus:z-[100] focus:bg-white focus:text-blue-700 focus:px-4
                     focus:py-2 focus:rounded-lg focus:shadow-lg focus:font-semibold
                     focus:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Skip to main content
        </a>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-KTR2RKPNGH"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-KTR2RKPNGH');
          `}
        </Script>

        {/* Google AdSense */}
        <Script
          id="adsense"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9024291771786234"
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />

        <Sidebar />

        {/* ✅ FIXED: Changed from <main> to <div> to avoid nested <main> tags */}
        {/* Each page already has its own <main> tag */}
        <div
          id="main-content"
          className="md:ml-[220px] min-h-screen flex flex-col
                     pt-[60px] md:pt-0"
        >
          <div className="flex-1 px-4 sm:px-6 md:px-8 lg:px-10 pt-2 sm:pt-4 pb-6 sm:pb-8">
            {children}
          </div>
          <Footer />
        </div>

        {/* ✅ NEW: Cookie Consent for AdSense compliance */}
        <CookieConsent />
      </body>
    </html>
  );
}

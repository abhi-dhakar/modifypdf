import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Script from "next/script";

export const viewport = {
  themeColor: "#355872", // indigo
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata = {
  title: {
    default: "ModifyPDF — Free PDF Tools Online",
    template: "%s — ModifyPDF",
  },
  description:
    "Free online PDF tools. Merge, split, compress, convert, rotate PDF files instantly. No sign-up, no watermark, no limits.",

  // ✅ Google Search Console Verification added perfectly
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
  ],

  metadataBase: new URL("https://www.modifypdf.in"),

  openGraph: {
    title: "ModifyPDF — Free PDF Tools Online",
    description:
      "Merge, split, compress, convert PDF files for free. No sign-up required.",
    url: "https://www.modifypdf.in",
    siteName: "ModifyPDF",
    // ✅ FIXED: Added rich image preview for social media sharing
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
    // ✅ FIXED: Added Twitter image card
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
      <head>
        {/* Google Analytics - Loads after main content */}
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

        {/* ✅ CRITICAL INP FIX: Google AdSense changed to next/script with lazyOnload */}
        {/* This ensures ads load in the background and DO NOT freeze your buttons! */}
        <Script
          id="adsense"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9024291771786234"
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />
      </head>

      {/* ✅ Added text-gray-900 and antialiased for better font rendering across the site */}
      <body className="bg-gray-100 text-gray-900 antialiased">
        <Sidebar />
        <main className="md:ml-[220px] p-4 sm:p-6 md:p-8 lg:p-10 min-h-screen pt-[80px] md:pt-4 lg:pt-6">
          {children}
        </main>
      </body>
    </html>
  );
}

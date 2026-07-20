// src/app/compress-pdf/layout.js
const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/compress-pdf`;

export const metadata = {
  title: "Compress PDF Online Free — Reduce File Size | ModifyPDF",
  description:
    "Reduce PDF file size without losing quality. Compress large PDFs instantly for email, upload, or storage. Free, no sign-up.",
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Compress PDF Online Free — Reduce File Size | ModifyPDF",
    description:
      "Reduce PDF file size without losing quality. Free, no sign-up.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Compress PDF — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Compress PDF Online Free — Reduce File Size | ModifyPDF",
    description:
      "Reduce PDF file size without losing quality. Free, no sign-up.",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  themeColor: "#F5C857",
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Compress PDF — ModifyPDF",
    url: TOOL_URL,
    description: "Reduce PDF file sizes instantly while maintaining quality.",
    applicationCategory: "BrowserApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    creator: { "@type": "Organization", name: "ModifyPDF", url: BASE_URL },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function CompressPdfLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

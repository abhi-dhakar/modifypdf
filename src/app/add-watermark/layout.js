const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/add-watermark`;

export const metadata = {
  title: "Add Watermark to PDF Free — Secure & Fast | ModifyPDF",
  description:
    "Stamp your PDF documents with custom text watermarks. Adjust opacity, size, rotation and position. 100% free and works securely in your browser.",
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Add Watermark to PDF Free — Secure & Fast | ModifyPDF",
    description:
      "Stamp your PDF documents with custom text watermarks. Adjust opacity, size, and rotation. Free and secure.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Add Watermark to PDF — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Add Watermark to PDF Free — ModifyPDF",
    description:
      "Stamp custom text watermarks on your PDF. Free, fast, and secure.",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  themeColor: "#7AB2B2",
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Add Watermark to PDF — ModifyPDF",
    url: TOOL_URL,
    description:
      "Add text watermarks to PDF files. Adjust font, color, opacity, rotation and position. Free and browser-based.",
    applicationCategory: "BrowserApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    creator: {
      "@type": "Organization",
      name: "ModifyPDF",
      url: BASE_URL,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function AddWatermarkLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

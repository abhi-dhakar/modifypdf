const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/pdf-to-word`;

export const viewport = {
  themeColor: "#2563EB",
};

export const metadata = {
  title: "PDF to Word Converter — Free Online | ModifyPDF",
  description:
    "Convert PDF to editable Word document (.docx) online for free. No signup, no installation. Preserves formatting, fonts and layout. Fast and secure.",
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "PDF to Word Converter — Free Online | ModifyPDF",
    description:
      "Convert PDF to editable Word documents instantly. Free, fast, secure. No signup required.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PDF to Word Converter — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF to Word Converter — Free Online | ModifyPDF",
    description:
      "Convert PDF to Word (.docx) online for free. Fast, secure, no signup.",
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
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "PDF to Word Converter — ModifyPDF",
    url: TOOL_URL,
    description:
      "Convert PDF files to editable Word documents online for free.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    // NOTE: aggregateRating removed — fabricated ratings violate Google's
    // structured data guidelines and can result in manual penalties.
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

export default function PdfToWordLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

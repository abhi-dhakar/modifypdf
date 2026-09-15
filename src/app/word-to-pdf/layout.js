const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/word-to-pdf`;

export const metadata = {
  title: "Word to PDF — Convert DOCX to PDF Free Online | ModifyPDF",
  description:
    "Convert Word documents (.doc, .docx) to PDF online for free. Preserves fonts, tables, images and layout. Fast, private, no sign-up, no watermark.",
  keywords: [
    "word to pdf",
    "docx to pdf",
    "convert word to pdf",
    "word to pdf free online",
    "doc to pdf",
  ],
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Word to PDF — Convert DOCX to PDF Free Online | ModifyPDF",
    description:
      "Convert Word documents (.doc, .docx) to PDF instantly. Formatting preserved. Free, private, no sign-up.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Word to PDF Converter — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Word to PDF — Convert DOCX to PDF Free Online | ModifyPDF",
    description: "Convert Word documents to PDF instantly. Preserves formatting. Free, no sign-up.",
    images: ["/og-image.png"],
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
    name: "Word to PDF — ModifyPDF",
    url: TOOL_URL,
    description: "Convert Word (.doc, .docx) files to PDF online for free. Layout and formatting preserved.",
    applicationCategory: "BrowserApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: ["Convert .doc to PDF", "Convert .docx to PDF", "Preserve formatting", "Private browser processing"],
    creator: { "@type": "Organization", name: "ModifyPDF", url: BASE_URL },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function WordToPdfLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

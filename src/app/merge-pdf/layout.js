const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/merge-pdf`;

export const metadata = {
  title: "Merge PDF Online Free — Combine PDF Files | ModifyPDF",
  description:
    "Combine multiple PDF files into one document instantly. Drag to reorder pages before merging. Free, no sign-up, and no watermarks.",
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Merge PDF Online Free — Combine PDF Files | ModifyPDF",
    description:
      "Combine multiple PDF files into one document instantly. Free, no sign-up, no watermarks.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Merge PDF Online Free — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Merge PDF Online Free — Combine PDF Files | ModifyPDF",
    description:
      "Combine multiple PDF files into one document instantly. Free, no sign-up.",
    images: ["/og-image.png"],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Merge PDF — ModifyPDF",
    url: TOOL_URL,
    description:
      "Combine and merge multiple PDF documents into a single file online for free.",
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

export default function MergePdfLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/split-pdf`;

export const metadata = {
  title: "Split PDF Online Free — Extract Pages & Ranges | ModifyPDF",
  description:
    "Split a PDF into multiple files instantly. Extract specific pages or divide by custom page ranges. Free, fast, and no sign-up required.",
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Split PDF Online Free — Extract Pages & Ranges | ModifyPDF",
    description:
      "Split a PDF into multiple files or extract specific pages. Free, no sign-up.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Split PDF Online Free — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Split PDF Online Free — Extract Pages & Ranges | ModifyPDF",
    description:
      "Split a PDF into multiple files or extract specific pages. Free, no sign-up.",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  themeColor: "#088395",
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Split PDF — ModifyPDF",
    url: TOOL_URL,
    description:
      "Split PDF documents into multiple files or extract specific pages. Free and browser-based.",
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

export default function SplitPdfLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

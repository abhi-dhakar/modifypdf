const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/rotate-pdf`;

export const viewport = {
  themeColor: "#53629E",
};

export const metadata = {
  title: "Rotate PDF Online Free — Flip PDF Pages 90° | ModifyPDF",
  description:
    "Rotate individual PDF pages 90° or 180° instantly. Fix upside-down or sideways PDF pages with a live preview. Free, fast, and no sign-up required.",
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Rotate PDF Online Free — Flip PDF Pages 90° | ModifyPDF",
    description:
      "Rotate PDF pages 90° or 180° instantly with a live visual preview. Free.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rotate PDF — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rotate PDF Online Free — Flip PDF Pages 90° | ModifyPDF",
    description: "Rotate PDF pages 90° or 180° instantly. Free, no sign-up.",
    images: ["/og-image.jpg"],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Rotate PDF — ModifyPDF",
    url: TOOL_URL,
    description:
      "Rotate individual PDF pages or the entire document instantly.",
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

export default function RotatePdfLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

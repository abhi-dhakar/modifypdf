const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/jpg-to-pdf`;

export const metadata = {
  title: "Convert JPG to PDF Online Free — Image to PDF | ModifyPDF",
  description:
    "Convert JPG, PNG, and other images to PDF instantly. Combine multiple images into one PDF file. Free, fast, and no sign-up required.",
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Convert JPG to PDF Online Free — Image to PDF | ModifyPDF",
    description:
      "Convert JPG and PNG images to PDF instantly. Combine multiple images. Free, no sign-up.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "JPG to PDF — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Convert JPG to PDF Online Free — Image to PDF | ModifyPDF",
    description:
      "Convert JPG and PNG images to PDF instantly. Free, no sign-up.",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  themeColor: "#4A70A9",
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "JPG to PDF Converter — ModifyPDF",
    url: TOOL_URL,
    description:
      "Convert and combine JPG or PNG images into a single PDF document instantly.",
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

export default function JpgToPdfLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

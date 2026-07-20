const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/pdf-to-jpg`;

export const viewport = {
  themeColor: "#87BAC3",
};

export const metadata = {
  title: "Convert PDF to JPG Online Free — PDF to Image | ModifyPDF",
  description:
    "Convert PDF pages to high-quality JPG or PNG images instantly. Control resolution up to 288 DPI. Free, fast, and no sign-up required.",
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Convert PDF to JPG Online Free — PDF to Image | ModifyPDF",
    description:
      "Convert PDF pages to JPG or PNG images instantly. Control quality and resolution. Free.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PDF to JPG — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Convert PDF to JPG Online Free — PDF to Image | ModifyPDF",
    description:
      "Convert PDF pages to JPG or PNG images instantly. Free, no sign-up.",
    images: ["/og-image.jpg"],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "PDF to JPG Converter — ModifyPDF",
    url: TOOL_URL,
    description:
      "Extract and convert PDF pages into high-quality JPG or PNG images.",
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

export default function PdfToJpgLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

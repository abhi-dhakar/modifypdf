const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/unlock-pdf`;

export const viewport = {
  themeColor: "#16a34a",
};

export const metadata = {
  title: "Unlock PDF Online Free — Remove PDF Password | ModifyPDF",
  description:
    "Remove password protection from PDF files instantly. Unlock secured PDFs for free without any software installation or sign-up.",
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Unlock PDF Online Free — Remove PDF Password | ModifyPDF",
    description:
      "Remove password protection from PDF files instantly. Free and secure.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Unlock PDF — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unlock PDF Online Free — Remove PDF Password | ModifyPDF",
    description:
      "Remove password protection from PDF files instantly. Free and secure.",
    images: ["/og-image.jpg"],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Unlock PDF — ModifyPDF",
    url: TOOL_URL,
    description: "Remove passwords and decryption security from PDF files.",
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

export default function UnlockPdfLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

const BASE_URL = "https://www.modifypdf.in";
const TOOL_URL = `${BASE_URL}/lock-pdf`;

export const viewport = {
  themeColor: "#FFF1CB",
};

export const metadata = {
  title: "Lock PDF Online Free — Password Protect PDF | ModifyPDF",
  description:
    "Protect your PDF with password encryption. Add password security to prevent unauthorized access. Free, fast, and no sign-up required.",
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Lock PDF Online Free — Password Protect PDF | ModifyPDF",
    description:
      "Add password protection to your PDF files instantly. Free and secure.",
    url: TOOL_URL,
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lock PDF — ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lock PDF Online Free — Password Protect PDF | ModifyPDF",
    description:
      "Add password protection to your PDF files instantly. Free and secure.",
    images: ["/og-image.jpg"],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Lock PDF — ModifyPDF",
    url: TOOL_URL,
    description: "Add password protection and encryption to your PDF files.",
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

export default function LockPdfLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

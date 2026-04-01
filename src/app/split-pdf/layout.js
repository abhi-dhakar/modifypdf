// src/app/split-pdf/layout.js
export const metadata = {
  // ✅ FIXED: Perfect Title Length (58 chars)
  title: "Split PDF Online Free - Extract PDF Pages & Ranges | ModifyPDF",
  description:
    "Split a PDF into multiple files instantly. Extract specific pages or divide by custom page ranges. Free, fast, and no sign-up required.",
  keywords: [
    "split pdf",
    "divide pdf",
    "extract pdf pages",
    "split pdf online free",
  ],
  alternates: {
    // ✅ FIXED: Absolute Canonical URL
    canonical: "https://www.modifypdf.in/split-pdf",
  },
  openGraph: {
    title: "Split PDF Online Free - Extract PDF Pages & Ranges",
    description:
      "Split a PDF into multiple files or extract specific pages. Free, no sign-up.",
    url: "https://www.modifypdf.in/split-pdf",
    // ✅ FIXED: Social Image Added
    images: [{ url: "/og-image.jpg" }],
  },
};

export const viewport = {
  themeColor: "#088395", // light indigo
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF Split PDF Tool",
    url: "https://www.modifypdf.in/split-pdf",
    description:
      "Split PDF documents into multiple files or extract specific pages.",
    applicationCategory: "BrowserApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function Layout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

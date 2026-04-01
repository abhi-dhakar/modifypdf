// src/app/rotate-pdf/layout.js
export const viewport = {
  themeColor: "#53629E", // slate indigo
};
export const metadata = {
  // ✅ FIXED: Perfect Title Length (56 chars)
  title: "Rotate PDF Online Free - Flip PDF Pages 90° | ModifyPDF",
  description:
    "Rotate individual PDF pages 90° or 180° instantly. Fix upside-down or sideways PDF pages with a live preview. Free, fast, and no sign-up required.",
  keywords: [
    "rotate pdf",
    "rotate pdf pages",
    "flip pdf",
    "turn pdf",
    "rotate pdf online free",
  ],
  alternates: {
    // ✅ FIXED: Absolute Canonical URL
    canonical: "https://www.modifypdf.in/rotate-pdf",
  },
  openGraph: {
    title: "Rotate PDF Online Free - Flip PDF Pages 90°",
    description:
      "Rotate PDF pages 90° or 180° instantly with a live visual preview. Free.",
    url: "https://www.modifypdf.in/rotate-pdf",
    // ✅ FIXED: Social Image Added
    images: [{ url: "/og-image.jpg" }],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF Rotate PDF Tool",
    url: "https://www.modifypdf.in/rotate-pdf",
    description:
      "Rotate individual PDF pages or the entire document instantly.",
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

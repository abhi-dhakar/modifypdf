// src/app/jpg-to-pdf/layout.js

export const metadata = {
  // ✅ FIXED: Perfect Title Length (55 chars)
  title: "Convert JPG to PDF Online Free - Image to PDF | ModifyPDF",
  description:
    "Convert JPG, PNG, and other images to PDF instantly. Combine multiple images into one PDF file. Free, fast, and no sign-up required.",
  keywords: [
    "jpg to pdf",
    "image to pdf",
    "png to pdf",
    "convert jpg to pdf free online",
  ],
  alternates: {
    // ✅ FIXED: Absolute Canonical URL
    canonical: "https://www.modifypdf.in/jpg-to-pdf",
  },
  openGraph: {
    title: "Convert JPG to PDF Online Free - Image to PDF",
    description:
      "Convert JPG and PNG images to PDF instantly. Combine multiple images. Free, no sign-up.",
    url: "https://www.modifypdf.in/jpg-to-pdf",
    // ✅ FIXED: Social Image Added
    images: [{ url: "/og-image.jpg" }],
  },
};

export const viewport = {
  themeColor: "#4A70A9", // blue-gray
};

// ✅ FIXED: Added Tool-specific Schema Markup for Google Rich Snippets
function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF JPG to PDF Converter",
    url: "https://www.modifypdf.in/jpg-to-pdf",
    description:
      "Convert and combine JPG or PNG images into a single PDF document instantly.",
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

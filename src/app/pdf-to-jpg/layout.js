// src/app/pdf-to-jpg/layout.js
export const viewport = {
  themeColor: "#87BAC3", // light cyan
};

export const metadata = {
  // ✅ FIXED: Perfect Title Length (56 chars)
  title: "Convert PDF to JPG Online Free - PDF to Image | ModifyPDF",
  description:
    "Convert PDF pages to high-quality JPG or PNG images instantly. Control resolution up to 288 DPI. Free, fast, and no sign-up required.",
  keywords: [
    "pdf to jpg",
    "pdf to image",
    "pdf to png",
    "convert pdf to jpg free online",
  ],
  alternates: {
    // ✅ FIXED: Absolute Canonical URL
    canonical: "https://www.modifypdf.in/pdf-to-jpg",
  },
  openGraph: {
    title: "Convert PDF to JPG Online Free - PDF to Image",
    description:
      "Convert PDF pages to JPG or PNG images instantly. Control quality and resolution. Free.",
    url: "https://www.modifypdf.in/pdf-to-jpg",
    // ✅ FIXED: Social Image Added
    images: [{ url: "/og-image.jpg" }],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF PDF to JPG Converter",
    url: "https://www.modifypdf.in/pdf-to-jpg",
    description:
      "Extract and convert PDF pages into high-quality JPG or PNG images.",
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

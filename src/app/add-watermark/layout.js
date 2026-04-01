// src/app/add-watermark/layout.js

export const metadata = {
  // ✅ FIXED: Perfect Title Length (53 chars)
  title: "Add Watermark to PDF Free - Secure & Fast | ModifyPDF",
  description:
    "Stamp your PDF documents with custom text watermarks. Adjust opacity, size, and rotation. 100% free and works securely in your browser.",
  alternates: {
    // ✅ FIXED: Absolute URL for canonical
    canonical: "https://www.modifypdf.in/add-watermark",
  },
  // ✅ FIXED: Added Tool-specific Open Graph tags
  openGraph: {
    title: "Add Watermark to PDF Free - Secure & Fast",
    description:
      "Stamp your PDF documents with custom text watermarks securely in your browser.",
    url: "https://www.modifypdf.in/add-watermark",
    images: [{ url: "/og-image.jpg" }],
  },
};

export const viewport = {
  themeColor: "#7AB2B2", // teal
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF Watermark Tool",
    // ✅ FIXED: Correct domain in Schema
    url: "https://www.modifypdf.in/add-watermark",
    description:
      "Add text watermarks to your PDF files securely in your browser.",
    applicationCategory: "BrowserApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function AddWatermarkLayout({ children }) {
  return (
    <>
      <ToolJsonLd />
      {children}
    </>
  );
}

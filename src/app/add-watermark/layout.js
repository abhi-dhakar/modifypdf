// src/app/add-watermark/layout.js

export const metadata = {
  title: "Add Watermark to PDF Free — Secure & Fast",
  description:
    "Stamp your PDF documents with custom text watermarks. Adjust opacity, size, and rotation. 100% free and works in your browser.",
  alternates: {
    canonical: "/add-watermark",
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF Watermark Tool",
    url: "https://modifypdf.com/add-watermark",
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

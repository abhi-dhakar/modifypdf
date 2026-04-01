// src/app/merge-pdf/layout.js
export const metadata = {
  // ✅ FIXED: Perfect Title Length (55 chars)
  title: "Merge PDF Online Free - Combine PDF Files | ModifyPDF",
  description:
    "Combine multiple PDF files into one document instantly. Drag to reorder pages before merging. Free, no sign-up, and no watermarks.",
  keywords: [
    "merge pdf",
    "combine pdf",
    "join pdf",
    "pdf merger",
    "merge pdf free",
  ],
  alternates: {
    // ✅ FIXED: Absolute Canonical URL
    canonical: "https://www.modifypdf.in/merge-pdf",
  },
  openGraph: {
    title: "Merge PDF Online Free - Combine PDF Files",
    description:
      "Combine multiple PDF files into one document instantly. Free, no sign-up.",
    url: "https://www.modifypdf.in/merge-pdf",
    // ✅ FIXED: Social Image Added
    images: [{ url: "/og-image.jpg" }],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF Merge PDF Tool",
    url: "https://www.modifypdf.in/merge-pdf",
    description: "Combine and merge multiple PDF documents into a single file.",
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

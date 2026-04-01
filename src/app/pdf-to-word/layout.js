// src/app/pdf-to-word/layout.js
export const viewport = {
  themeColor: "#2563EB",
};
export const metadata = {
  title: "PDF to Word Converter - Free Online | ModifyPDF",
  description:
    "Convert PDF to editable Word document (.docx) online for free. No signup, no installation. Preserves formatting, fonts & layout. Fast & secure.",
  keywords: [
    "pdf to word",
    "pdf to docx",
    "convert pdf to word",
    "pdf to word converter",
    "pdf to word free",
    "pdf to word online",
    "free pdf to docx converter",
    "pdf to editable word",
  ],
  alternates: {
    canonical: "https://www.modifypdf.in/pdf-to-word",
  },
  openGraph: {
    title: "PDF to Word Converter - Free Online | ModifyPDF",
    description:
      "Convert PDF to editable Word documents instantly. Free, fast, secure. No signup required.",
    url: "https://www.modifypdf.in/pdf-to-word",
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF to Word Converter - Free Online | ModifyPDF",
    description:
      "Convert PDF to Word (.docx) online for free. Fast, secure, no signup.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function PdfToWordLayout({ children }) {
  return (
    <>
      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "PDF to Word Converter",
            url: "https://www.modifypdf.in/pdf-to-word",
            description:
              "Convert PDF files to editable Word documents online for free",
            applicationCategory: "UtilityApplication",
            operatingSystem: "Any",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              ratingCount: "2847",
            },
            provider: {
              "@type": "Organization",
              name: "ModifyPDF",
              url: "https://www.modifypdf.in",
            },
          }),
        }}
      />
      {children}
    </>
  );
}

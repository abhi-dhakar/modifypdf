export const metadata = {
  title: "Blog — PDF Tips, Guides & Tutorials | ModifyPDF",
  description:
    "Read free guides and tutorials on PDF tools. Learn how to merge, compress, convert, and manage PDF files like a pro. Updated regularly.",
  keywords: [
    "pdf blog",
    "pdf tips",
    "pdf tutorials",
    "how to merge pdf",
    "compress pdf guide",
    "pdf to word guide",
  ],
  alternates: {
    canonical: "https://www.modifypdf.in/blog",
  },
  openGraph: {
    title: "Blog — PDF Tips & Tutorials | ModifyPDF",
    description:
      "PDF tips, guides and tutorials. Free resources for managing your documents.",
    url: "https://www.modifypdf.in/blog",
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ModifyPDF Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — PDF Tips & Tutorials | ModifyPDF",
    description: "PDF guides, tips and tutorials for working with PDF files.",
    images: ["/og-image.png"],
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

export default function BlogLayout({ children }) {
  return <div className="px-4">{children}</div>;
}

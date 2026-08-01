// src/app/blog/layout.js
export const metadata = {
  // ✅ FIXED: Better title with branding
  title: "Blog - PDF Tips, Guides & Tutorials | ModifyPDF",
  description:
    "Read free guides and tutorials on PDF tools. Learn how to merge, compress, convert, and manage PDF files like a pro.",
  alternates: {
    // ✅ FIXED: Absolute URL for canonical
    canonical: "https://www.modifypdf.in/blog",
  },
  openGraph: {
    title: "Blog - PDF Tips & Tutorials | ModifyPDF",
    description:
      "PDF tips, guides and tutorials. Free resources for managing your documents.",
    url: "https://www.modifypdf.in/blog",
    // ✅ FIXED: Added image for social sharing
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ModifyPDF Blog",
      },
    ],
  },
};

export default function BlogLayout({ children }) {
  // ✅ FIXED: Added consistent padding for mobile and desktop
  return <div className="px-4">{children}</div>;
}

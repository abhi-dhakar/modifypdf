export default function robots() {
  const baseUrl = "https://www.modifypdf.in";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/_next/",
          // Processing / transient pages – must stay out of the index
          "/compress-pdf/processing",
          "/compress-pdf/processing/",
          "/merge-pdf/processing",
          "/merge-pdf/processing/",
          "/split-pdf/processing",
          "/split-pdf/processing/",
          "/rotate-pdf/processing",
          "/rotate-pdf/processing/",
          "/pdf-to-jpg/processing",
          "/pdf-to-jpg/processing/",
          "/pdf-to-word/processing",
          "/pdf-to-word/processing/",
          "/jpg-to-pdf/processing",
          "/jpg-to-pdf/processing/",
        ],
      },
      {
        // Ensure Google image bot can crawl SEO illustrations for rich results
        userAgent: "Googlebot-Image",
        allow: "/",
      },
      {
        userAgent: "Googlebot",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

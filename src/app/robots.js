export default function robots() {
  const baseUrl = "https://www.modifypdf.in";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          // Disallow processing sub-pages explicitly (not universally wildcard-safe)
          "/compress-pdf/processing",
          "/merge-pdf/processing",
          "/split-pdf/processing",
          "/rotate-pdf/processing",
          "/pdf-to-jpg/processing",
          "/pdf-to-word/processing",
          "/jpg-to-pdf/processing",
        ],
      },
      {
        // Allow image bots to index tool preview images for rich results
        userAgent: "Googlebot-Image",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}

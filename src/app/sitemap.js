// src/app/sitemap.js

export default function sitemap() {
  const baseUrl = "https://www.modifypdf.in";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },

    // 🔥 Core Tools (HIGH SEO VALUE)
    ...[
      "merge-pdf",
      "split-pdf",
      "compress-pdf",
      "pdf-to-word",
      "word-to-pdf",
      "jpg-to-pdf",
      "pdf-to-jpg",
      "rotate-pdf",
      "add-watermark",
      "lock-pdf",
      "unlock-pdf",
    ].map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    })),

    // 📄 Static Pages
    ...["about", "contact", "privacy-policy", "terms"].map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    })),

    // ✍️ Blog Main Page
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },

    // 🧠 Blog Posts (SEO Gold)
    ...[
      "how-to-merge-pdf-files",
      "how-to-split-pdf-files",
      "compress-pdf-without-losing-quality",
      "pdf-to-word-complete-guide",
      "word-to-pdf-conversion-guide",
      "jpg-to-pdf-complete-guide",
      "pdf-to-jpg-conversion-guide",
      "how-to-rotate-pdf-pages",
    ].map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    })),
  ];
}

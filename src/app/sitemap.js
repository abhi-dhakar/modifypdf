import fs from "fs";
import path from "path";

const BASE_URL = "https://www.modifypdf.in";

/**
 * Read blog slugs dynamically from the content directory.
 * Falls back to empty array if directory doesn't exist.
 */
function getBlogSlugs() {
  try {
    const blogsDir = path.join(process.cwd(), "content", "blogs");
    return fs
      .readdirSync(blogsDir)
      .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
      .map((file) => file.replace(/\.(mdx|md)$/, ""));
  } catch {
    return [];
  }
}

export default function sitemap() {
  const blogSlugs = getBlogSlugs();

  // Use a stable date for static pages — only update when content changes
  // This prevents crawlers from wasting budget re-crawling unchanged pages
  const SITE_LAUNCH_DATE = "2024-01-01";
  const TOOLS_UPDATED_DATE = "2025-01-01";

  return [
    // ---------------------------------------------------------------------------
    // Homepage
    // ---------------------------------------------------------------------------
    {
      url: BASE_URL,
      lastModified: TOOLS_UPDATED_DATE,
      changeFrequency: "weekly",
      priority: 1.0,
    },

    // ---------------------------------------------------------------------------
    // Core Tool Pages (high SEO value)
    // ---------------------------------------------------------------------------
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
      url: `${BASE_URL}/${slug}`,
      lastModified: TOOLS_UPDATED_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    })),

    // ---------------------------------------------------------------------------
    // Static Pages
    // ---------------------------------------------------------------------------
    ...["about", "contact", "privacy-policy", "terms"].map((slug) => ({
      url: `${BASE_URL}/${slug}`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: "yearly",
      priority: 0.5,
    })),

    // ---------------------------------------------------------------------------
    // Blog Index
    // ---------------------------------------------------------------------------
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date().toISOString().split("T")[0],
      changeFrequency: "weekly",
      priority: 0.8,
    },

    // ---------------------------------------------------------------------------
    // Blog Posts (dynamically read from filesystem)
    // ---------------------------------------------------------------------------
    ...blogSlugs.map((slug) => ({
      url: `${BASE_URL}/blog/${slug}`,
      lastModified: TOOLS_UPDATED_DATE,
      changeFrequency: "yearly",
      priority: 0.7,
    })),
  ];
}

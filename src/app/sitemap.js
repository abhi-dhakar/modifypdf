import fs from "fs";
import path from "path";

const BASE_URL = "https://www.modifypdf.in";

/**
 * Read blog slugs with lastModified derived from file mtime when possible.
 * Falls back to a recent stable date if FS is unavailable.
 */
function getBlogEntries() {
  const fallbackDate = new Date("2026-09-15");
  try {
    const blogsDir = path.join(process.cwd(), "content", "blogs");
    const files = fs.readdirSync(blogsDir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
    return files.map((file) => {
      const slug = file.replace(/\.(mdx|md)$/, "");
      const filePath = path.join(blogsDir, file);
      let lastModified = fallbackDate;
      try {
        const stat = fs.statSync(filePath);
        if (stat.mtime) lastModified = stat.mtime;
      } catch {}
      // Try to read frontmatter date / publishedAt as more accurate if available
      try {
        const raw = fs.readFileSync(filePath, "utf-8");
        const match = raw.match(/(date|publishedAt):\s*["']?([0-9]{4}-[0-9]{2}-[0-9]{2})["']?/);
        if (match) {
          const d = new Date(match[2]);
          if (!isNaN(d)) lastModified = d;
        }
      } catch {}
      return { slug, lastModified };
    });
  } catch {
    return [];
  }
}

export default function sitemap() {
  const blogEntries = getBlogEntries();

  // Use a fresh, realistic lastModified for indexable pages.
  // Google prefers recent dates for actively maintained pages – do not use 2024.
  const TOOL_LAST_MODIFIED = new Date("2026-09-15");
  const STATIC_LAST_MODIFIED = new Date("2026-09-01");

  const toolSlugs = [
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
  ];

  const staticSlugs = ["about", "contact", "privacy-policy", "terms"];

  return [
    // -------------------------------------------------------------------------
    // Homepage – highest priority, crawled most often
    // -------------------------------------------------------------------------
    {
      url: BASE_URL,
      lastModified: TOOL_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },

    // -------------------------------------------------------------------------
    // Core Tool Pages – high SEO value, competitive keywords
    // -------------------------------------------------------------------------
    ...toolSlugs.map((slug) => ({
      url: `${BASE_URL}/${slug}`,
      lastModified: TOOL_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    })),

    // -------------------------------------------------------------------------
    // Static / informational pages
    // -------------------------------------------------------------------------
    ...staticSlugs.map((slug) => ({
      url: `${BASE_URL}/${slug}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.6,
    })),

    // -------------------------------------------------------------------------
    // Blog Index – updated whenever a post is added
    // -------------------------------------------------------------------------
    {
      url: `${BASE_URL}/blog`,
      lastModified: TOOL_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },

    // -------------------------------------------------------------------------
    // Blog Posts – one entry per MDX file
    // -------------------------------------------------------------------------
    ...blogEntries.map(({ slug, lastModified }) => ({
      url: `${BASE_URL}/blog/${slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}

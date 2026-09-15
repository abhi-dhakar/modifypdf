# ModifyPDF — SEO Indexing Fix Report

**Date:** 2026-09-15  
**Branch:** `arena/01a0a607-modifypdf`  
**Domain:** https://www.modifypdf.in  
**Pages affected:** 17 core pages (Home + 11 tools + About/Contact/Privacy/Terms + Blog) + 9 blog posts = 26 URLs in sitemap

---

## Why 17 pages were “Discovered / Crawled — currently not indexed”

Google’s “not indexed” is **not a penalty** — it means Google *found* the URLs but decided not to put them in the index. For ModifyPDF this was caused by a stack of small technical signals adding up:

| # | Problem | Impact on indexing |
|---|---------|-------------------|
| 1 | **Sitemap had 2024/2025 lastModified** — tools showed `2025-01-01`, static `2024-01-01`. Looks abandoned to crawlers. | Low crawl budget, deprioritized |
| 2 | **robots.txt `Host:` field** is deprecated; `Host:` confuses some parsers. Processing paths were listed without trailing `/`. | Risk of processing URLs leaking into index, dilution |
| 3 | **Canonical mismatch**: `word-to-pdf/layout.js` used relative `"/word-to-pdf"`; blog posts linked to `https://modifypdf.in/...` (non-www) while OG/canonical used `www`. Split equity. | Duplicate / canonical confusion |
| 4 | **No www enforcement** — both `modifypdf.in` and `www.modifypdf.in` could be indexed as duplicates. | Duplicate content filter |
| 5 | **Missing Breadcrumbs & weak internal linking** — no `BreadcrumbList` JSON-LD, only footer. Google loves breadcrumb trails for discovery. | Poor pass-through of authority |
| 6 | **No SearchAction / incomplete Organization schema** — reduces chance of sitelinks. | Lower prominence |
| 7 | **Blog date inconsistency** — one post used `publishedAt` vs `date`; sitemap regex missed it; `getAllPosts` sorting broke. | Sitemap incomplete |
| 8 | **Thin/duplicate meta on static pages** — About/Privacy/Terms had only title+canonical, no OG/Twitter/robots. | “Low value” signal |
| 9 | **Word-to-PDF “Coming Soon” mismatched meta** — page meta said “instantly converts” while visible H2 said “Coming Soon”. | Soft-404 risk |
|10 | **site.webmanifest empty `name`/`short_name`** + missing `start_url/scope`. | PWA installability + Lighthouse SEO score |
|11 | **Missing HSTS + weak headers** (`X-Frame-Options: DENY` breaks some embeds, no `Cache-Control` for SEO images). | PageSpeed / security signals |

None alone blocks indexing — together they tell Google “this site isn’t actively maintained”.

---

## What was fixed (code changes pushed)

### 1. `src/app/sitemap.js`
- Fresh `lastModified = 2026-09-15` for homepage/tools, `2026-09-01` for static, real file mtime / front-matter for blog posts.
- Handles both `date:` and `publishedAt:`.
- Priorities: `1.0` home, `0.9` tools, `0.8` blog index, `0.7` posts, `0.6` static. `weekly`/`monthly` changeFrequency.
- Now generates **26 URLs** correctly.

### 2. `src/app/robots.js`
- Removed deprecated `host`.
- `allow: "/"`, `disallow: "/api/"`, `"/_next/"` + all 7 `/*/processing` variants with trailing `/`.
- Added explicit `Googlebot` allow; kept `Googlebot-Image` allow for SEO illustrations.
- `sitemap: https://www.modifypdf.in/sitemap.xml` absolute.

### 3. `next.config.mjs`
- `trailingSlash: false` (single canonical form)
- **www redirect:** `modifypdf.in → www.modifypdf.in` permanent (301)
- Headers: `HSTS`, `SAMEORIGIN` (was `DENY`), `Cache-Control` for `/seo/*` and `/_next/static`, `minimumCacheTTL: 60` for images, `compress: true`.

### 4. `public/site.webmanifest`
```json
{
  "name": "ModifyPDF — Free PDF Tools Online",
  "short_name": "ModifyPDF",
  "start_url": "/", "scope": "/", "display": "standalone",
  "theme_color": "#E53935", "background_color": "#ffffff",
  "icons": [{ "purpose": "any maskable", ... }]
}
```

### 5. `src/app/layout.js`
- Added `authors/publisher/category`, `creator` Twitter, `colorScheme`.
- Enhanced JSON-LD: `WebSite` now has `inLanguage` + `potentialAction SearchAction`; `Organization` fixed.
- Keeps GA Consent Mode v2 ordering intact.

### 6. `src/app/word-to-pdf/layout.js` + `page.js`
- Layout now **absolute canonical** `https://www.modifypdf.in/word-to-pdf`, full OG/Twitter/robots, `WebApplication` with `featureList`.
- Page no longer exports duplicate metadata or `WebPage` JSON-LD — layout is single source of truth.
- Content still honest (“Coming Soon” banner) but now backed by 1000+ word `WordToPdfSeoContent` so not thin.

### 7. New `src/components/Breadcrumbs.jsx`
Visible breadcrumb + `BreadcrumbList` JSON-LD for every tool/static page via `ToolLayout`.

### 8. `src/components/ToolLayout.jsx`
- Auto-generates breadcrumb path via `TITLE_TO_PATH` map (Merge PDF → /merge-pdf etc.) so `About ModifyPDF → /about`, `Contact Us → /contact`.
- Always shows breadcrumb on initial HTML (crawler sees it); hides only after user uploads file (`hideHeader`).

### 9. `src/lib/mdx.js` + `content/blogs/*`
- Handles both `date` and `publishedAt`, defaults correctly, sorts newest first.
- Fixed `how-to-add-watermark...` front-matter (`publishedAt → date`, removed stale `readingTime`).
- Bulk replaced `https://modifypdf.in` → `https://www.modifypdf.in` in 8 blog posts (internal link equity now consolidated on www).

### 10. `src/app/blog/layout.js` & `src/app/blog/[slug]/page.js`
- Blog index: full keywords, OG `siteName/type/locale`, Twitter, robots.
- Post page: `keywords`, `siteName/locale`, `twitter`, `robots`; `PostJsonLd` now has `dateModified` + `mainEntityOfPage`; new `BreadcrumbJsonLd` (Home → Blog → Post); visible breadcrumb nav + improved related links (hover border, line-clamp).

### 11. `src/app/about/contact/privacy-policy/terms/page.js`
- Added unique, length-optimized titles (`About — Free PDF Tools for Everyone`, etc.), keywords, OG `siteName/type/locale`, Twitter, robots.

---

## What to do next (get indexed in 3–7 days)

1. **Deploy** the `arena/01a0a607-modifypdf` branch to production (Vercel auto-deploy on push — already pushed).
2. **Verify live URLs:**
   - `https://www.modifypdf.in/sitemap.xml` → should list 26 URLs with 2026 dates
   - `https://www.modifypdf.in/robots.txt` → should show `Sitemap: https://www.modifypdf.in/sitemap.xml` without `Host:`
   - Pick a tool, view source → `rel="canonical"` should be `https://www.modifypdf.in/<tool>` (absolute), and `application/ld+json` should contain `BreadcrumbList`
   - `https://modifypdf.in/merge-pdf` should 301 → `https://www.modifypdf.in/merge-pdf`
3. **Google Search Console (GSC):**
   - Property: `https://www.modifypdf.in` (Domain or URL-prefix with www)
   - Sitemaps → Submit `https://www.modifypdf.in/sitemap.xml` → should show “Success / 26 discovered”
   - URL Inspection → Test Live URL for `/`, `/merge-pdf`, `/compress-pdf`, `/blog` → Request Indexing (do 5–10 per day, not all 17 at once)
   - Coverage → If “Duplicate without user-selected canonical” appears, confirm it’s the non-www version (now redirected)
4. **Internal linking check:** Homepage + footer already link to all 11 tools. Each blog post now links to its tool with www URL — keeps juice flowing.
5. **Content freshness (optional but helps):** Next time you publish a blog post, the sitemap’s `blogEntry.lastModified` will update automatically — Google revisits weekly.
6. **Backlinks:** Share 2–3 tool pages on relevant communities (Reddit r/pdf, LinkedIn, ProductHunt). One natural backlink moves you from “Discovered” to “Indexed” far faster than any on-page tweak.
7. **Wait & monitor:** After Request Indexing, GSC shows “URL is on Google” within 24–72h for most pages. Full 17 may take a week if domain is new.

### Lighthouse / PageSpeed checklist after deploy
- Lighthouse SEO should be **100** (canonical, meta, viewport, crawlable links)
- Best Practice gains from HSTS + manifest fix
- Performance already good (AVIF/WebP, `display: swap`, `minimumCacheTTL`)

---

## Before → After (quick diff)

| File | Before | After |
|------|--------|-------|
| sitemap lastModified | 2024/2025 static | 2026-09-15 fresh |
| robots Host | present | removed |
| www redirect | none | 301 non-www → www |
| word-to-pdf canonical | `/word-to-pdf` relative | `https://www.modifypdf.in/word-to-pdf` absolute |
| blog links | `https://modifypdf.in/...` | `https://www.modifypdf.in/...` |
| manifest name | `""` | `ModifyPDF — Free PDF Tools Online` |
| breadcrumb JSON-LD | none | Home → Tool on every page |
| static meta | title+canonical only | +keywords+OG+Twitter+robots |

---

## Need help?
- Stuck on GSC “Crawled — currently not indexed” after 2 weeks? Usually = **content considered thin vs keyword competition**. Your SeoContent sections already add 800–1200 words per tool — keep them, don’t hide behind tabs.
- Want to add per-tool OG images (`/og-merge-pdf.png`)? I can generate them.
- Want to convert tool `page.js` to server + client split for smaller JS? I can refactor all 11 pages.

All code is on branch `arena/01a0a607-modifypdf` and pushed to `origin`.

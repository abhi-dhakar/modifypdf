// src/app/blog/[slug]/page.js
import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft, Tag, Calendar, PenSquare, Home, ChevronRight } from "lucide-react";

// ✅ SAFE DATE HELPERS
function safeISODate(date) {
  const d = new Date(date);
  return date && !isNaN(d) ? d.toISOString() : undefined;
}

function safeLocaleDate(date) {
  const d = new Date(date);
  return date && !isNaN(d)
    ? d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "No date";
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  if (!slug) return {};

  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    return {};
  }
  if (!post) return {};

  const canonical = `https://www.modifypdf.in/blog/${slug}`;

  return {
    title: `${post.title} | ModifyPDF Blog`,
    description: post.excerpt,
    keywords: [post.tag?.toLowerCase(), "pdf guide", "pdf tutorial", post.title.split(" ").slice(0, 3).join(" ")].filter(Boolean),
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${post.title} — ModifyPDF`,
      description: post.excerpt,
      url: canonical,
      siteName: "ModifyPDF",
      type: "article",
      locale: "en_IN",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      publishedTime: safeISODate(post.date),
      authors: [post.author || "ModifyPDF Team"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — ModifyPDF`,
      description: post.excerpt,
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
}

function PostJsonLd({ post, slug }) {
  const canonical = `https://www.modifypdf.in/blog/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `https://www.modifypdf.in/og-image.png`,
    datePublished: safeISODate(post.date),
    dateModified: safeISODate(post.date),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    author: {
      "@type": "Organization",
      name: post.author || "ModifyPDF",
      url: "https://www.modifypdf.in",
    },
    publisher: {
      "@type": "Organization",
      name: "ModifyPDF",
      logo: {
        "@type": "ImageObject",
        url: `https://www.modifypdf.in/logo.png`,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function BreadcrumbJsonLd({ post, slug }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.modifypdf.in" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.modifypdf.in/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://www.modifypdf.in/blog/${slug}` },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function BlogPost({ params }) {
  const { slug } = await params;

  if (!slug) return notFound();

  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    return notFound();
  }
  if (!post) return notFound();

  const allPosts = getAllPosts();
  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <PostJsonLd post={post} slug={slug} />
      <BreadcrumbJsonLd post={post} slug={slug} />

      <div className="max-w-3xl mx-auto">
        {/* Breadcrumbs – visible */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 mt-6 flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-nb-ink-soft sm:mt-0"
        >
          <Link href="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-nb-coral-deep">
            <Home size={13} strokeWidth={3} aria-hidden="true" /> Home
          </Link>
          <ChevronRight size={12} strokeWidth={3} className="text-nb-ink/40" aria-hidden="true" />
          <Link href="/blog" className="transition-colors hover:text-nb-coral-deep">
            Blog
          </Link>
          <ChevronRight size={12} strokeWidth={3} className="text-nb-ink/40" aria-hidden="true" />
          <span aria-current="page" className="max-w-[160px] truncate border-b-[3px] border-nb-lemon pb-0.5 text-nb-ink">
            {post.title}
          </span>
        </nav>

        {/* Back */}
        <Link
          href="/blog"
          className="group mb-6 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-nb-ink-soft transition-colors hover:text-nb-coral-deep"
        >
          <ArrowLeft
            size={15}
            strokeWidth={3}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to blog
        </Link>

        {/* Header */}
        <header className="mb-8">
          {post.tag && (
            <div
              className="nb-chip nb-sticker mb-5"
            >
              <Tag size={13} strokeWidth={2.6} aria-hidden="true" /> {post.tag}
            </div>
          )}

          <h1 className="mb-5 text-[34px] leading-[1.0] tracking-[-0.03em] text-nb-ink sm:text-[46px]">
            {post.title}
          </h1>

          <p className="mb-6 text-base leading-8 text-nb-ink-soft sm:text-lg">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b-[3px] border-nb-ink pb-6 font-mono text-[11px] font-bold uppercase tracking-wider text-nb-ink-soft">
            <span className="flex items-center gap-1.5">
              <Calendar size={15} />
              {safeLocaleDate(post.date)}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock size={15} /> {post.readingTime}
            </span>

            <span className="flex items-center gap-1.5">
              <PenSquare size={15} /> {post.author || "ModifyPDF Team"}
            </span>
          </div>
        </header>

        {/* Content – ensure headings are crawlable + GFM tables */}
        <article className="nb-prose prose prose-base max-w-none sm:prose-lg prose-headings:tracking-tight prose-h2:font-display prose-h2:text-[30px] prose-h2:leading-tight sm:prose-h2:text-[36px]">
          <MDXRemote source={post.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </article>

        {/* Related – internal linking helps indexing */}
        {related.length > 0 && (
          <div className="mt-12 mb-8 border-t-[3px] border-nb-ink pt-10">
            <h2 className="mb-5 font-display text-2xl tracking-tight text-nb-ink">
              Keep reading
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="border-[3px] border-nb-ink bg-nb-paper p-5 shadow-nb-xs transition-all hover:-translate-y-1 hover:shadow-nb"
                >
                  <h3 className="mb-2 font-display text-base leading-snug tracking-tight text-nb-ink line-clamp-2">{p.title}</h3>
                  <p className="text-sm text-nb-ink-soft/75 line-clamp-2">{p.excerpt}</p>
                  <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-nb-ink-soft/75">
                    <Clock size={14} /> {p.readingTime}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

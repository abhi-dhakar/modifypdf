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
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-gray-500 mt-6 sm:mt-0 mb-6">
          <Link href="/" className="hover:text-red-600 inline-flex items-center gap-1">
            <Home size={14} /> Home
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <Link href="/blog" className="hover:text-red-600">
            Blog
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span aria-current="page" className="font-semibold text-gray-900 truncate max-w-[160px]">
            {post.title}
          </span>
        </nav>

        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500
                     hover:text-red-600 transition-colors mb-6 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Blog
        </Link>

        {/* Header */}
        <header className="mb-8">
          {post.tag && (
            <div
              className="inline-flex items-center gap-1.5 bg-red-50 text-red-600
                            text-sm font-bold px-4 py-2 rounded-sm mb-5"
            >
              <Tag size={14} /> {post.tag}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">
            {post.title}
          </h1>

          <p className="text-gray-600 text-base sm:text-lg mb-6">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 pb-6 border-b">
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
        <article className="prose prose-base sm:prose-lg max-w-none prose-headings:tracking-tight prose-a:text-red-600 hover:prose-a:text-red-700 prose-table:border prose-th:bg-gray-50">
          <MDXRemote source={post.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </article>

        {/* Related – internal linking helps indexing */}
        {related.length > 0 && (
          <div className="border-t pt-10 mt-12 mb-8">
            <h2 className="text-xl font-bold mb-5">Related Articles</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="bg-white border rounded-sm p-5 hover:shadow-md hover:border-red-200 transition"
                >
                  <h3 className="font-bold text-base mb-2 line-clamp-2">{p.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{p.excerpt}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-3">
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

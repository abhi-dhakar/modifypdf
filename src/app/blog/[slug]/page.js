// src/app/blog/[slug]/page.js
import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft, Tag, Calendar, PenSquare } from "lucide-react";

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

  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} | ModifyPDF Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `https://www.modifypdf.in/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} — ModifyPDF`,
      description: post.excerpt,
      url: `https://www.modifypdf.in/blog/${slug}`,
      type: "article",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      // ✅ SAFE DATE
      publishedTime: safeISODate(post.date),
      authors: [post.author || "ModifyPDF Team"],
    },
  };
}

function PostJsonLd({ post }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `https://www.modifypdf.in/og-image.jpg`,
    // ✅ SAFE DATE
    datePublished: safeISODate(post.date),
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

export default async function BlogPost({ params }) {
  const { slug } = await params;

  if (!slug) return notFound();

  const post = getPostBySlug(slug);
  if (!post) return notFound();

  const allPosts = getAllPosts();
  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <PostJsonLd post={post} />

      <div className="max-w-3xl mx-auto">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500
                     hover:text-blue-600 transition-colors mb-8 mt-6 sm:mt-0 group"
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
              className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600
                            text-sm font-bold px-4 py-2 rounded-full mb-5"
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

        {/* Content */}
        <div className="prose prose-base sm:prose-lg max-w-none">
          <MDXRemote source={post.content} />
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="border-t pt-10 mb-12">
            <h2 className="text-xl font-bold mb-5">Related Articles</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="bg-white border rounded-2xl p-5 hover:shadow-md transition"
                >
                  <h3 className="font-bold text-base mb-2">{p.title}</h3>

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

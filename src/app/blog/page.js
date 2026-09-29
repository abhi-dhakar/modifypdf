// src/app/blog/page.js
import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import { BookOpen, Clock, ArrowRight, Tag, Star } from "lucide-react";

export default function BlogPage() {
  const posts = getAllPosts();
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-10 mt-8 sm:mt-0">
        <div
          className="mb-5 inline-flex items-center gap-2 border-2 border-nb-ink bg-nb-coral px-4 py-2 text-sm font-bold text-nb-ink"
        >
          <BookOpen size={16} /> PDF Guides & Tutorials
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-nb-ink mb-3 tracking-tight">
          ModifyPDF Blog
        </h1>
        <p className="text-nb-ink-soft text-base sm:text-lg max-w-2xl leading-relaxed">
          Practical guides to help you work smarter with PDF files. Free tips,
          tutorials, and tool walkthroughs.
        </p>
      </div>

      {/* Featured post */}
      {featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="block mb-0 group"
          aria-label={`Read featured post: ${featured.title}`}
        >
          <div
            className="border-[3px] border-nb-ink bg-nb-coral-deep p-8 text-nb-cream shadow-nb-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-nb sm:p-10"
          >
            <div
              className="mb-5 inline-flex items-center gap-2 border-2 border-nb-cream bg-nb-lemon px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-nb-ink"
            >
              {/* ✅ FIXED: Replaced emoji with icon */}
              <Star size={14} className="fill-white" /> Featured Post
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold mb-4 group-hover:underline underline-offset-4 decoration-2"
            >
              {featured.title}
            </h2>
            <p className="mb-6 max-w-2xl text-base leading-relaxed text-nb-cream/90">
              {featured.excerpt}
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              {/* ✅ FIXED: Increased font sizes for mobile */}
              <div className="flex items-center gap-4 font-mono text-[11px] font-bold uppercase tracking-wider text-nb-cream/80">
                <span className="flex items-center gap-1.5">
                  <Clock size={14} /> {featured.readingTime}
                </span>
                <span>
                  {new Date(featured.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div
                className="flex items-center gap-1.5 border-b-[3px] border-nb-lemon pb-0.5 text-base font-bold text-nb-cream transition-all group-hover:gap-2.5"
              >
                Read more <ArrowRight size={18} strokeWidth={3} aria-hidden="true" />
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Rest of posts */}
      {rest.length > 0 && (
        <>
          <h2 className="mb-6 font-display text-2xl tracking-tight text-nb-ink">
            All articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-0">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex min-h-[48px] flex-col border-[3px] border-nb-ink bg-nb-paper p-6 shadow-nb-xs transition-all hover:-translate-y-1 hover:shadow-nb"
                aria-label={`Read article: ${post.title}`}
              >
                {post.tag && (
                  <div
                    className="mb-4 inline-flex items-center gap-1.5 border-2 border-nb-ink bg-nb-lemon px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-nb-ink"
                  >
                    <Tag size={12} /> {post.tag}
                  </div>
                )}
                <h3
                  className="mb-2 font-display text-lg leading-snug tracking-tight text-nb-ink transition-colors group-hover:text-nb-coral-deep"
                >
                  {post.title}
                </h3>
                <p className="text-sm text-nb-ink-soft leading-relaxed mb-5 line-clamp-2">
                  {post.excerpt}
                </p>
                {/* ✅ FIXED: Increased font sizes & better spacing */}
                <div className="mt-auto flex items-center justify-between border-t-2 border-dashed border-nb-ink/40 pt-4">
                  <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-wider text-nb-ink-soft/75">
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} /> {post.readingTime}
                    </span>
                  </div>
                  <ArrowRight
                    size={16}
                    strokeWidth={3}
                    aria-hidden="true"
                    className="text-nb-ink-soft/70 transition-all group-hover:translate-x-1 group-hover:text-nb-coral-deep"
                  />
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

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
          className="inline-flex items-center gap-2 bg-blue-50 text-blue-600
                        text-sm font-semibold px-4 py-2 rounded-full mb-5"
        >
          <BookOpen size={16} /> PDF Guides & Tutorials
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
          ModifyPDF Blog
        </h1>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl leading-relaxed">
          Practical guides to help you work smarter with PDF files. Free tips,
          tutorials, and tool walkthroughs.
        </p>
      </div>

      {/* Featured post */}
      {featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="block mb-12 group"
          aria-label={`Read featured post: ${featured.title}`}
        >
          <div
            className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl
                          p-8 sm:p-10 text-white hover:shadow-xl transition-all duration-300"
          >
            <div
              className="inline-flex items-center gap-2 bg-white/20 text-white
                            text-sm font-bold px-4 py-1.5 rounded-full mb-5"
            >
              {/* ✅ FIXED: Replaced emoji with icon */}
              <Star size={14} className="fill-white" /> Featured Post
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold mb-4 group-hover:underline
                           underline-offset-4 decoration-2"
            >
              {featured.title}
            </h2>
            <p className="text-blue-100 text-base leading-relaxed mb-6 max-w-2xl">
              {featured.excerpt}
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              {/* ✅ FIXED: Increased font sizes for mobile */}
              <div className="flex items-center gap-4 text-sm text-blue-200">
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
                className="flex items-center gap-1.5 text-base font-bold text-white
                              group-hover:gap-2.5 transition-all"
              >
                Read more <ArrowRight size={18} />
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Rest of posts */}
      {rest.length > 0 && (
        <>
          <h2 className="text-xl font-bold text-gray-900 mb-6">All Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-white border border-gray-200 rounded-2xl p-6
                           hover:shadow-md hover:border-blue-300 transition-all group min-h-[48px]"
                aria-label={`Read article: ${post.title}`}
              >
                {post.tag && (
                  <div
                    className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600
                                  text-xs font-bold px-3 py-1 rounded-full mb-4"
                  >
                    <Tag size={12} /> {post.tag}
                  </div>
                )}
                <h3
                  className="font-bold text-gray-900 text-lg mb-2
                               group-hover:text-blue-600 transition-colors leading-snug"
                >
                  {post.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-5 line-clamp-2">
                  {post.excerpt}
                </p>
                {/* ✅ FIXED: Increased font sizes & better spacing */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} /> {post.readingTime}
                    </span>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1
                                                    transition-all"
                  />
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Footer note */}
      <footer className="text-sm text-gray-500 text-center pb-12 pt-8 border-t border-gray-200">
        © {new Date().getFullYear()} ModifyPDF — Free online PDF tools.
      </footer>
    </div>
  );
}

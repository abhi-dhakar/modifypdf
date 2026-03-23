import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import { BookOpen, Clock, ArrowRight, Tag } from "lucide-react";

export const metadata = {
  title: "ModifyPDF Blog - PDF Tips & Guides",
  description: "Learn PDF tips, tricks, and guides to improve productivity.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div
          className="inline-flex items-center gap-2 bg-blue-50 text-blue-600
                        text-xs font-semibold px-3 py-1.5 rounded-full mb-4"
        >
          <BookOpen size={13} /> PDF Guides & Tutorials
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Blog</h1>
        <p className="text-gray-500 text-sm max-w-lg">
          Practical guides to help you work smarter with PDF files. Free tips,
          tutorials, and tool walkthroughs.
        </p>
      </div>

      {/* Featured post */}
      {featured && (
        <Link href={`/blog/${featured.slug}`} className="block mb-10 group">
          <div
            className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl
                          p-7 text-white hover:shadow-lg transition-shadow"
          >
            <div
              className="inline-flex items-center gap-2 bg-white/20 text-white
                            text-xs font-medium px-3 py-1 rounded-full mb-4"
            >
              ⭐ Featured Post
            </div>
            <h2
              className="text-xl sm:text-2xl font-bold mb-3 group-hover:underline
                           underline-offset-2"
            >
              {featured.title}
            </h2>
            <p className="text-blue-100 text-sm leading-relaxed mb-5 max-w-2xl">
              {featured.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-blue-200">
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {featured.readingTime}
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
                className="flex items-center gap-1 text-sm font-medium text-white
                              group-hover:gap-2 transition-all"
              >
                Read more <ArrowRight size={15} />
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Rest of posts */}
      {rest.length > 0 && (
        <>
          <h2 className="text-base font-semibold text-gray-700 mb-4">
            All Articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-white border border-gray-200 rounded-xl p-5
                           hover:shadow-sm hover:border-blue-200 transition-all group"
              >
                {/* Tag */}
                {post.tag && (
                  <div
                    className="inline-flex items-center gap-1 bg-blue-50 text-blue-600
                                  text-xs font-medium px-2.5 py-1 rounded-full mb-3"
                  >
                    <Tag size={10} /> {post.tag}
                  </div>
                )}
                <h3
                  className="font-semibold text-gray-800 text-sm sm:text-base mb-2
                               group-hover:text-blue-600 transition-colors leading-snug"
                >
                  {post.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {post.readingTime}
                    </span>
                    <span>
                      {new Date(post.date).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-gray-300 group-hover:text-blue-500
                                                    transition-colors"
                  />
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Footer note */}
      <p className="text-xs text-gray-400 text-center pb-8">
        ModifyPDF — Free online PDF tools. No sign-up required.
      </p>
    </div>
  );
}

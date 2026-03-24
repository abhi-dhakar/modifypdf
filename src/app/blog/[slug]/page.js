import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { Clock, ArrowLeft, Tag, Calendar } from "lucide-react";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params; // 👈 await params
  const post = getPostBySlug(slug);
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `https://www.modifypdf.in/blog/${slug}` },
    openGraph: {
      title: `${post.title} — ModifyPDF`,
      description: post.excerpt,
      url: `https://www.modifypdf.in/blog/${slug}`,
      type: "article",
    },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params; // 👈 await params
  const post = getPostBySlug(slug);
  const allPosts = getAllPosts();
  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Back button */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-gray-500
                   hover:text-blue-600 transition-colors mb-8 group"
      >
        <ArrowLeft
          size={15}
          className="group-hover:-translate-x-0.5 transition-transform"
        />
        Back to Blog
      </Link>

      {/* Header */}
      <div className="mb-8">
        {post.tag && (
          <div
            className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600
                          text-xs font-semibold px-3 py-1.5 rounded-full mb-4"
          >
            <Tag size={11} /> {post.tag}
          </div>
        )}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
          {post.title}
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-5">
          {post.excerpt}
        </p>
        <div
          className="flex items-center gap-4 text-xs text-gray-400 pb-6
                        border-b border-gray-200"
        >
          <span className="flex items-center gap-1.5">
            <Calendar size={13} />
            {new Date(post.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} /> {post.readingTime}
          </span>
          <span className="flex items-center gap-1.5">
            ✍️ {post.author || "ModifyPDF Team"}
          </span>
        </div>
      </div>

      {/* MDX Content */}
      <div
        className="prose prose-sm sm:prose prose-gray max-w-none
                      prose-headings:font-bold prose-headings:text-gray-800
                      prose-p:text-gray-600 prose-p:leading-relaxed
                      prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
                      prose-strong:text-gray-800
                      prose-ul:text-gray-600 prose-ol:text-gray-600
                      prose-li:my-1
                      prose-code:bg-gray-100 prose-code:text-blue-600
                      prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
                      prose-code:text-sm prose-code:font-medium
                      prose-blockquote:border-blue-400 prose-blockquote:bg-blue-50
                      prose-blockquote:py-1 prose-blockquote:rounded-r-lg
                      prose-hr:border-gray-200 mb-12"
      >
        <MDXRemote source={post.content} />
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <div className="border-t border-gray-200 pt-8 mb-10">
          <h2 className="text-base font-semibold text-gray-800 mb-4">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="bg-white border border-gray-200 rounded-xl p-4
                           hover:border-blue-200 hover:shadow-sm transition-all group"
              >
                <h3
                  className="text-sm font-semibold text-gray-800 mb-1
                               group-hover:text-blue-600 transition-colors leading-snug"
                >
                  {p.title}
                </h3>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-2">
                  <Clock size={11} /> {p.readingTime}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <div
        className="bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl
                      p-6 text-white text-center mb-8"
      >
        <h3 className="font-bold text-lg mb-2">Ready to try it yourself?</h3>
        <p className="text-blue-100 text-sm mb-4">
          All ModifyPDF tools are free — no sign-up, no watermark.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-white text-blue-600
                     font-semibold text-sm px-5 py-2.5 rounded-lg
                     hover:bg-blue-50 transition-colors"
        >
          Explore Free PDF Tools →
        </Link>
      </div>
    </div>
  );
}

// src/lib/mdx.js
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

// ✅ FINAL FIX: "content/blog" is now "content/blogs" to match your folder name exactly.
const blogsDir = path.join(process.cwd(), "content/blogs");

export function getAllPosts() {
  const files = fs.readdirSync(blogsDir);

  const posts = files
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const slug = filename.replace(".mdx", "");
      const raw = fs.readFileSync(path.join(blogsDir, filename), "utf-8");
      const { data, content } = matter(raw);
      return {
        slug,
        ...data,
        readingTime: readingTime(content).text,
      };
    });

  return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPostBySlug(slug) {
  const filePath = path.join(blogsDir, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    ...data,
    content,
    readingTime: readingTime(content).text,
  };
}

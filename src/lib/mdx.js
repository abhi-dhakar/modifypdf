// src/lib/mdx.js
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const blogsDir = path.join(process.cwd(), "content/blogs");

function normalizeDate(data) {
  const raw = data.date || data.publishedAt;
  if (raw && !isNaN(new Date(raw))) return new Date(raw).toISOString().split("T")[0];
  return new Date().toISOString().split("T")[0];
}

export function getAllPosts() {
  if (!fs.existsSync(blogsDir)) return [];
  const files = fs.readdirSync(blogsDir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.(mdx|md)$/, "");
    const raw = fs.readFileSync(path.join(blogsDir, filename), "utf-8");
    const { data, content } = matter(raw);
    const normalizedDate = normalizeDate(data);
    return {
      slug,
      title: data.title || slug,
      excerpt: data.excerpt || "",
      author: data.author || "ModifyPDF Team",
      tag: data.tag || null,
      content,
      ...data,
      date: normalizedDate,
      readingTime: data.readingTime || readingTime(content).text,
    };
  });

  return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPostBySlug(slug) {
  const mdxPath = path.join(blogsDir, `${slug}.mdx`);
  const mdPath = path.join(blogsDir, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : mdPath;
  if (!fs.existsSync(filePath)) {
    throw new Error(`Blog post not found: ${slug}`);
  }
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const normalizedDate = normalizeDate(data);
  return {
    slug,
    title: data.title || slug,
    excerpt: data.excerpt || "",
    author: data.author || "ModifyPDF Team",
    tag: data.tag || null,
    ...data,
    date: normalizedDate,
    content,
    readingTime: data.readingTime || readingTime(content).text,
  };
}

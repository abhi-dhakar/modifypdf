// src/components/ToolCard.jsx
import Link from "next/link";

export default function ToolCard({ title, link }) {
  return (
    <Link href={link}>
      <div
        className="border-2 p-4 sm:p-6 hover:shadow-nb cursor-pointer transition active:scale-95 touch-manipulation"
      >
        <h2 className="text-base sm:text-xl font-semibold">{title}</h2>
      </div>
    </Link>
  );
}

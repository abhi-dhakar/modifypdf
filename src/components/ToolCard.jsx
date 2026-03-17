// src/components/ToolCard.jsx
import Link from "next/link";

export default function ToolCard({ title, link }) {
  return (
    <Link href={link}>
      <div
        className="border rounded-xl p-4 sm:p-6 hover:shadow-lg
                      cursor-pointer transition active:scale-95
                      touch-manipulation"
      >
        <h2 className="text-base sm:text-xl font-semibold">{title}</h2>
      </div>
    </Link>
  );
}

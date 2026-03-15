import Link from "next/link";

export default function ToolCard({ title, link }) {
  return (
    <Link href={link}>
      <div className="border rounded-xl p-6 hover:shadow-lg cursor-pointer transition">
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
    </Link>
  );
}

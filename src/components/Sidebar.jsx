// src/components/Sidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Combine,
  Scissors,
  Archive,
  FileText,
  FileImage,
  RotateCw,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const tools = [
    { name: "Merge PDF", path: "/merge-pdf", icon: Combine },
    { name: "Split PDF", path: "/split-pdf", icon: Scissors },
    { name: "Compress PDF", path: "/compress-pdf", icon: Archive },
    { name: "PDF to Word", path: "/pdf-to-word", icon: FileText },
    { name: "Word to PDF", path: "/word-to-pdf", icon: FileText },
    { name: "JPG to PDF", path: "/jpg-to-pdf", icon: FileImage },
    { name: "PDF to JPG", path: "/pdf-to-jpg", icon: FileImage },
    { name: "Rotate PDF", path: "/rotate-pdf", icon: RotateCw },
  ];

  return (
    <aside className="w-60 bg-white border-r sticky top-0 h-screen overflow-y-auto shrink-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-8">ModifyPDF</h1>

        <nav className="flex flex-col gap-3">
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            const isActive = pathname === tool.path;

            return (
              <Link
                key={i}
                href={tool.path}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors
                  ${
                    isActive
                      ? "bg-blue-50 text-blue-600 font-medium"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
              >
                <Icon size={18} />
                {tool.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

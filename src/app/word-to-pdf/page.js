// src/app/word-to-pdf/page.js
"use client";

import ToolLayout from "@/components/ToolLayout";

export default function WordToPDF() {
  return (
    <ToolLayout
      title="Word to PDF"
      description="Convert Word documents (.doc, .docx) to PDF format instantly."
    >
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-6xl mb-6">🚧</div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Coming Soon
        </h2>
        <p className="text-gray-500 text-sm max-w-sm">
          We're working on this feature. Word to PDF conversion will be
          available shortly.
        </p>
      </div>
    </ToolLayout>
  );
}

"use client";

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import MergePdfClient from "@/components/MergePdfClient";
import MergePdfSeoContent from "@/components/seo/MergePdfSeoContent";

export default function MergePDFPage() {
  const [hasFiles, setHasFiles] = useState(false);

  return (
    <>
      <ToolLayout
        title="Merge PDF"
        description="Combine multiple PDF files into one document. Drag to reorder before merging."
        hideHeader={hasFiles}
        noCard={hasFiles}
      >
        <MergePdfClient onFilesChange={setHasFiles} />
      </ToolLayout>

      <MergePdfSeoContent />
    </>
  );
}

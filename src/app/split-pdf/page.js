"use client";

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import SplitPdfClient from "@/components/SplitPdfClient";
import SplitPdfSeoContent from "@/components/seo/SplitPdfSeoContent";

export default function SplitPDFPage() {
  const [hasFiles, setHasFiles] = useState(false);

  return (
    <>
      <ToolLayout
        title="Split PDF"
        description="Extract pages or split a PDF into multiple documents instantly."
        hideHeader={hasFiles}
        noCard={hasFiles}
      >
        <SplitPdfClient onFilesChange={setHasFiles} />
      </ToolLayout>

      <SplitPdfSeoContent />
    </>
  );
}

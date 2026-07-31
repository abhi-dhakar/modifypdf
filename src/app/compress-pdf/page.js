"use client";

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import CompressPdfClient from "@/components/CompressPdfClient";
import CompressPdfSeoContent from "@/components/seo/CompressPdfSeoContent";

export default function CompressPDFPage() {
  const [hasFiles, setHasFiles] = useState(false);

  return (
    <>
      <ToolLayout
        title="Compress PDF"
        description="Reduce PDF file size while maintaining maximum quality."
        hideHeader={hasFiles}
        noCard={hasFiles}
      >
        <CompressPdfClient onFilesChange={setHasFiles} />
      </ToolLayout>

      <CompressPdfSeoContent />
    </>
  );
}

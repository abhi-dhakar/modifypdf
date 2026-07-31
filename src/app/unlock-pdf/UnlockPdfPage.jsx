"use client";

import ToolLayout from "@/components/ToolLayout";
import UnlockPdfContent from "@/components/UnlockPdfContent";
import UnlockPdfSeoContent from "@/components/seo/UnlockPdfSeoContent";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function UnlockPdfPage() {
  return (
    <>
      <ToolLayout
        title="Unlock PDF"
        description="Remove password protection and security restrictions from your PDF files instantly."
      >
        <UnlockPdfContent />
      </ToolLayout>

      {/* Full-width SEO landing content */}
      <UnlockPdfSeoContent />
    </>
  );
}

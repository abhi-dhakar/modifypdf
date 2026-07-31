"use client";

import ToolLayout from "@/components/ToolLayout";
import LockPdfContent from "@/components/LockPdfContent";
import LockPdfSeoContent from "@/components/seo/LockPdfSeoContent";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function LockPdfPage() {
  return (
    <>
      <ToolLayout
        title="Lock PDF"
        description="Protect your PDF with strong password encryption."
      >
        <LockPdfContent />
      </ToolLayout>

      {/* Full-width SEO landing content */}
      <LockPdfSeoContent />
    </>
  );
}

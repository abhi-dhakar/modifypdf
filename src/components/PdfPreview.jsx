// src/components/PdfPreview.jsx
"use client";

import { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PdfPreview({ file }) {
  const [url, setUrl] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [error, setError] = useState(null);
  const [containerWidth, setContainerWidth] = useState(110);

  // Adjust preview width based on screen size
  useEffect(() => {
    const update = () => {
      setContainerWidth(window.innerWidth < 640 ? 90 : 150);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!file) {
      setUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  if (!url) return null;

  if (error) {
    return (
      <div className="flex h-24 w-full items-center justify-center border-2 border-nb-ink bg-nb-coral/40 sm:h-32">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-nb-ink">
          Preview unavailable
        </p>
      </div>
    );
  }

  return (
    <div className="pdf-preview">
      <Document
        file={url}
        onLoadSuccess={({ numPages }) => {
          setNumPages(numPages);
          setError(null);
        }}
        onLoadError={(err) => {
          console.error("PDF preview error:", err);
          setError(err);
        }}
        loading={
          <div className="flex h-24 w-full animate-pulse items-center justify-center border-2 border-nb-ink bg-nb-cream-deep sm:h-32">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-nb-ink-soft/70">
              Loading…
            </span>
          </div>
        }
      >
        <Page
          pageNumber={1}
          width={containerWidth}
          renderTextLayer={false}
          renderAnnotationLayer={false}
        />
      </Document>

      {numPages && (
        <p className="mt-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-nb-ink-soft/70">
          {numPages} {numPages === 1 ? "page" : "pages"}
        </p>
      )}
    </div>
  );
}

// src/components/WatermarkPdfViewer.jsx
"use client";

import { Document, Page, pdfjs } from "react-pdf";
import { Loader2 } from "lucide-react";

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function WatermarkPdfViewer({ previewUrl, numPages, setNumPages, zoom = 1.0 }) {
  if (!previewUrl) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 size={32} className="animate-spin text-gray-300" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6 items-center">
      <Document
        file={previewUrl}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        loading={
          <div className="flex flex-col items-center gap-3 text-gray-500 my-20">
            <Loader2
              size={24}
              className="animate-spin text-cyan-600"
            />
            <span className="text-sm font-medium">
              Loading document...
            </span>
          </div>
        }
      >
        {/* Render ALL pages for continuous scroll */}
        {numPages &&
          Array.from(new Array(numPages), (el, index) => (
            <div
              key={`page_${index + 1}`}
              className="relative mb-6 group transition-all duration-300 ease-in-out"
            >
              {/* Page Number Indicator */}
              <div className="absolute -left-12 top-0 text-[10px] font-bold text-gray-400 hidden sm:block">
                {index + 1}
              </div>

              <Page
                pageNumber={index + 1}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                scale={zoom}
                className="shadow-md transition-shadow group-hover:shadow-xl"
              />
            </div>
          ))}
      </Document>
    </div>
  );
}

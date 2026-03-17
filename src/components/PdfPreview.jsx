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
      <div className="w-full h-24 sm:h-32 bg-red-50 border border-red-200 rounded flex items-center justify-center">
        <p className="text-red-500 text-xs">Preview failed</p>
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
          <div className="w-full h-24 sm:h-32 bg-gray-100 rounded animate-pulse flex items-center justify-center">
            <span className="text-gray-400 text-xs">Loading...</span>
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
        <p className="text-xs text-gray-400 mt-1">
          {numPages} {numPages === 1 ? "page" : "pages"}
        </p>
      )}
    </div>
  );
}

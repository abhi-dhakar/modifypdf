// src/lib/splitPdf.js

import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";

// Extract selected pages into ONE PDF
export async function extractPages(file, pageNumbers) {
  const arrayBuffer = await file.arrayBuffer();
  const srcPdf = await PDFDocument.load(arrayBuffer);
  const newPdf = await PDFDocument.create();

  // pageNumbers is array like [0, 2, 4] (0-indexed)
  const copiedPages = await newPdf.copyPages(srcPdf, pageNumbers);
  copiedPages.forEach((page) => newPdf.addPage(page));

  const pdfBytes = await newPdf.save();
  return pdfBytes;
}

// Split into individual PDFs — returns ZIP blob
export async function splitAllPages(file, pageNumbers) {
  const arrayBuffer = await file.arrayBuffer();
  const srcPdf = await PDFDocument.load(arrayBuffer);
  const zip = new JSZip();

  const pagesToSplit =
    pageNumbers.length > 0 ? pageNumbers : srcPdf.getPageIndices();

  for (const pageIndex of pagesToSplit) {
    const newPdf = await PDFDocument.create();
    const [copiedPage] = await newPdf.copyPages(srcPdf, [pageIndex]);
    newPdf.addPage(copiedPage);

    const pdfBytes = await newPdf.save();
    const fileName = `page-${pageIndex + 1}.pdf`;
    zip.file(fileName, pdfBytes);
  }

  const zipBlob = await zip.generateAsync({ type: "blob" });
  return zipBlob;
}

// Split by ranges — e.g., ["1-3", "4-6", "7"]
export async function splitByRanges(file, ranges) {
  const arrayBuffer = await file.arrayBuffer();
  const srcPdf = await PDFDocument.load(arrayBuffer);
  const zip = new JSZip();

  for (let i = 0; i < ranges.length; i++) {
    const range = ranges[i];
    const newPdf = await PDFDocument.create();

    // Parse range like "1-3" or "5"
    let pageIndices = [];
    if (range.includes("-")) {
      const [start, end] = range.split("-").map(Number);
      for (let p = start - 1; p <= end - 1; p++) {
        if (p >= 0 && p < srcPdf.getPageCount()) {
          pageIndices.push(p);
        }
      }
    } else {
      const p = parseInt(range) - 1;
      if (p >= 0 && p < srcPdf.getPageCount()) {
        pageIndices.push(p);
      }
    }

    if (pageIndices.length > 0) {
      const copiedPages = await newPdf.copyPages(srcPdf, pageIndices);
      copiedPages.forEach((page) => newPdf.addPage(page));

      const pdfBytes = await newPdf.save();
      zip.file(`split-${i + 1}_pages-${range}.pdf`, pdfBytes);
    }
  }

  const zipBlob = await zip.generateAsync({ type: "blob" });
  return zipBlob;
}

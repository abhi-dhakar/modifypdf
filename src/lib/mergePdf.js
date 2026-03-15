// src/lib/mergePdf.js

import { PDFDocument } from "pdf-lib";

export async function mergePDF(files) {
  const mergedPdf = await PDFDocument.create();

  for (const file of files) {
    // Read File object as ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();

    const pdf = await PDFDocument.load(arrayBuffer);

    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());

    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  const mergedBytes = await mergedPdf.save();

  return mergedBytes;
}

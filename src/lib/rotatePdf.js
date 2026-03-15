// src/lib/rotatePdf.js

import { PDFDocument, degrees } from "pdf-lib";

export async function rotatePDF(file, rotations) {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  const pages = pdfDoc.getPages();

  // rotations is an object like { 0: 90, 2: 180, 5: 270 }
  // key = page index, value = rotation degrees to ADD

  for (const [pageIndex, rotation] of Object.entries(rotations)) {
    const idx = parseInt(pageIndex);
    if (idx >= 0 && idx < pages.length && rotation !== 0) {
      const page = pages[idx];
      const currentRotation = page.getRotation().angle;
      page.setRotation(degrees(currentRotation + rotation));
    }
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

export async function rotateAllPages(file, rotation) {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  const pages = pdfDoc.getPages();

  pages.forEach((page) => {
    const currentRotation = page.getRotation().angle;
    page.setRotation(degrees(currentRotation + rotation));
  });

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

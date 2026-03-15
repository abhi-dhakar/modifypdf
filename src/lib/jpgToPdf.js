// src/lib/jpgToPdf.js

import { PDFDocument } from "pdf-lib";

export async function jpgToPDF(imageFiles, settings = {}) {
  const {
    pageSize = "fit", // "fit" | "a4" | "letter"
    orientation = "auto", // "auto" | "portrait" | "landscape"
    margin = 0, // pixels
  } = settings;

  const PAGE_SIZES = {
    a4: { width: 595.28, height: 841.89 },
    letter: { width: 612, height: 792 },
  };

  const pdfDoc = await PDFDocument.create();

  for (const file of imageFiles) {
    const arrayBuffer = await file.arrayBuffer();
    const uint8 = new Uint8Array(arrayBuffer);

    let image;

    // Detect image type
    const type = file.type.toLowerCase();

    if (type === "image/jpeg" || type === "image/jpg") {
      image = await pdfDoc.embedJpg(uint8);
    } else if (type === "image/png") {
      image = await pdfDoc.embedPng(uint8);
    } else {
      // Try jpg first, fallback to png
      try {
        image = await pdfDoc.embedJpg(uint8);
      } catch {
        image = await pdfDoc.embedPng(uint8);
      }
    }

    const imgWidth = image.width;
    const imgHeight = image.height;

    let pageWidth, pageHeight;

    if (pageSize === "fit") {
      // Page matches image size
      pageWidth = imgWidth + margin * 2;
      pageHeight = imgHeight + margin * 2;
    } else {
      // Fixed page size
      const size = PAGE_SIZES[pageSize] || PAGE_SIZES.a4;

      if (
        orientation === "landscape" ||
        (orientation === "auto" && imgWidth > imgHeight)
      ) {
        pageWidth = size.height;
        pageHeight = size.width;
      } else {
        pageWidth = size.width;
        pageHeight = size.height;
      }
    }

    const page = pdfDoc.addPage([pageWidth, pageHeight]);

    // Calculate image dimensions to fit within page with margin
    const availWidth = pageWidth - margin * 2;
    const availHeight = pageHeight - margin * 2;

    let drawWidth, drawHeight;

    if (pageSize === "fit") {
      drawWidth = imgWidth;
      drawHeight = imgHeight;
    } else {
      // Scale to fit
      const scaleX = availWidth / imgWidth;
      const scaleY = availHeight / imgHeight;
      const scale = Math.min(scaleX, scaleY);

      drawWidth = imgWidth * scale;
      drawHeight = imgHeight * scale;
    }

    // Center on page
    const x = (pageWidth - drawWidth) / 2;
    const y = (pageHeight - drawHeight) / 2;

    page.drawImage(image, {
      x,
      y,
      width: drawWidth,
      height: drawHeight,
    });
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

import { PDFDocument, degrees } from "pdf-lib";

const PAGE_SIZES = {
  fit: null,
  a4: { width: 595.28, height: 841.89 },
  a3: { width: 841.89, height: 1190.55 },
  a5: { width: 419.53, height: 595.28 },
  letter: { width: 612, height: 792 },
  legal: { width: 612, height: 1008 },
  tabloid: { width: 792, height: 1224 },
  b4: { width: 708.66, height: 1000.63 },
  b5: { width: 498.9, height: 708.66 },
  executive: { width: 522, height: 756 },
  postcard: { width: 283.46, height: 419.53 },
  photo4x6: { width: 288, height: 432 },
  photo5x7: { width: 360, height: 504 },
};

export async function jpgToPDF(imageFiles, settings = {}) {
  const {
    pageSize = "fit",
    orientation = "auto",
    margin = 0,
    rotations = {},
  } = settings;

  const pdfDoc = await PDFDocument.create();

  for (let i = 0; i < imageFiles.length; i++) {
    const file = imageFiles[i];
    // The UI uses clockwise rotation, while pdf-lib uses counter-clockwise.
    // We map clockwise to counter-clockwise here.
    const userRotation = rotations[i] || 0;
    const rotation = (360 - (userRotation % 360)) % 360;

    const arrayBuffer = await file.arrayBuffer();
    const uint8 = new Uint8Array(arrayBuffer);

    let image;
    const type = file.type.toLowerCase();

    if (type === "image/jpeg" || type === "image/jpg") {
      image = await pdfDoc.embedJpg(uint8);
    } else if (type === "image/png") {
      image = await pdfDoc.embedPng(uint8);
    } else {
      try {
        image = await pdfDoc.embedJpg(uint8);
      } catch {
        image = await pdfDoc.embedPng(uint8);
      }
    }

    const imgWidth = image.width;
    const imgHeight = image.height;

    // Calculate effective dimensions based on rotation
    const is90Step = rotation === 90 || rotation === 270;
    const boxWidth = is90Step ? imgHeight : imgWidth;
    const boxHeight = is90Step ? imgWidth : imgHeight;

    let pageWidth, pageHeight;

    if (pageSize === "fit") {
      pageWidth = boxWidth + margin * 2;
      pageHeight = boxHeight + margin * 2;
    } else {
      const size = PAGE_SIZES[pageSize] || PAGE_SIZES.a4;

      if (
        orientation === "landscape" ||
        (orientation === "auto" && boxWidth > boxHeight)
      ) {
        pageWidth = size.height;
        pageHeight = size.width;
      } else {
        pageWidth = size.width;
        pageHeight = size.height;
      }
    }

    const page = pdfDoc.addPage([pageWidth, pageHeight]);

    const availWidth = pageWidth - margin * 2;
    const availHeight = pageHeight - margin * 2;

    let drawWidth, drawHeight;

    if (pageSize === "fit") {
      drawWidth = imgWidth;
      drawHeight = imgHeight;
    } else {
      const scaleX = availWidth / boxWidth;
      const scaleY = availHeight / boxHeight;
      const scale = Math.min(scaleX, scaleY);

      drawWidth = imgWidth * scale;
      drawHeight = imgHeight * scale;
    }

    // Bounding Box dimensions after scaling
    const finalBoxWidth = is90Step ? drawHeight : drawWidth;
    const finalBoxHeight = is90Step ? drawWidth : drawHeight;

    // Center of the bounding box on the page
    const bx = (pageWidth - finalBoxWidth) / 2;
    const by = (pageHeight - finalBoxHeight) / 2;

    // Calculate drawing (x, y) to pivot around the correct corner for pdf-lib
    let x = bx;
    let y = by;

    if (rotation === 90) {
      x = bx + finalBoxWidth;
      y = by;
    } else if (rotation === 180) {
      x = bx + finalBoxWidth;
      y = by + finalBoxHeight;
    } else if (rotation === 270) {
      x = bx;
      y = by + finalBoxHeight;
    }

    page.drawImage(image, {
      x,
      y,
      width: drawWidth,
      height: drawHeight,
      rotate: degrees(rotation),
    });
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

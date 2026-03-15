// src/lib/pdfToJpg.js

import { pdfjs } from "react-pdf";
import JSZip from "jszip";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export async function pdfToJPG(file, settings = {}) {
  const {
    quality = 0.92, // 0.1 to 1.0
    scale = 2, // 1 = 72dpi, 2 = 144dpi, 3 = 216dpi
    format = "jpg", // "jpg" | "png"
    selectedPages = [], // empty = all pages
  } = settings;

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  const totalPages = pdf.numPages;

  const pagesToConvert =
    selectedPages.length > 0
      ? selectedPages
      : Array.from({ length: totalPages }, (_, i) => i);

  const zip = new JSZip();
  const images = [];

  for (const pageIndex of pagesToConvert) {
    const page = await pdf.getPage(pageIndex + 1); // pdf.js uses 1-based

    const viewport = page.getViewport({ scale });

    // Create canvas
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    const context = canvas.getContext("2d");

    // White background (for JPG — no transparency)
    if (format === "jpg") {
      context.fillStyle = "#FFFFFF";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Render page
    await page.render({
      canvasContext: context,
      viewport: viewport,
    }).promise;

    // Convert to image
    const mimeType = format === "png" ? "image/png" : "image/jpeg";
    const extension = format === "png" ? "png" : "jpg";

    const blob = await new Promise((resolve) => {
      canvas.toBlob(resolve, mimeType, quality);
    });

    const fileName = `page-${pageIndex + 1}.${extension}`;

    zip.file(fileName, blob);

    // Store for preview
    images.push({
      name: fileName,
      blob: blob,
      pageNumber: pageIndex + 1,
    });

    // Cleanup
    canvas.remove();
  }

  // If single page, return just the image
  if (images.length === 1) {
    return {
      type: "single",
      blob: images[0].blob,
      name: images[0].name,
      format: format,
    };
  }

  // Multiple pages — return ZIP
  const zipBlob = await zip.generateAsync({ type: "blob" });

  return {
    type: "zip",
    blob: zipBlob,
    name: `pdf-to-${format}.zip`,
    format: format,
    count: images.length,
  };
}

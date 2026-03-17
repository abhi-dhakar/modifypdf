// src/lib/pdfToWord.js

import { pdfjs } from "react-pdf";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  PageBreak,
  HeadingLevel,
  AlignmentType,
  Header,
  Footer,
} from "docx";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// ==========================================
// Extract text from a single PDF page
// ==========================================
async function extractPageText(pdfDoc, pageIndex) {
  const page = await pdfDoc.getPage(pageIndex + 1);
  const textContent = await page.getTextContent();
  const viewport = page.getViewport({ scale: 1 });

  // Group text items by their Y position (line grouping)
  const lineMap = new Map();
  const tolerance = 3; // pixels — items within this Y range are on the same line

  for (const item of textContent.items) {
    if (!item.str && item.str !== " ") continue;

    // PDF Y is bottom-up, flip it
    const y = Math.round(viewport.height - item.transform[5]);
    const x = Math.round(item.transform[4]);
    const fontSize = Math.round(item.transform[0]) || 12;
    const fontName = item.fontName || "";

    // Find existing line within tolerance
    let lineY = null;
    for (const [existingY] of lineMap) {
      if (Math.abs(existingY - y) <= tolerance) {
        lineY = existingY;
        break;
      }
    }

    if (lineY === null) {
      lineY = y;
      lineMap.set(lineY, []);
    }

    lineMap.get(lineY).push({
      text: item.str,
      x,
      y: lineY,
      fontSize,
      fontName,
      width: item.width || 0,
    });
  }

  // Sort lines by Y position (top to bottom)
  const sortedLines = [...lineMap.entries()]
    .sort(([a], [b]) => a - b)
    .map(([y, items]) => {
      // Sort items within line by X position (left to right)
      items.sort((a, b) => a.x - b.x);
      return { y, items };
    });

  // Detect gaps between lines for paragraph breaks
  const lines = [];
  let prevY = null;

  for (const line of sortedLines) {
    const text = line.items.map((item) => item.text).join("");
    const avgFontSize =
      line.items.reduce((sum, item) => sum + item.fontSize, 0) /
      line.items.length;

    // Detect if this is a heading (larger font)
    const maxFontOnPage =
      sortedLines.length > 0
        ? Math.max(
            ...sortedLines.flatMap((l) => l.items.map((i) => i.fontSize)),
          )
        : 12;

    const isHeading = avgFontSize >= maxFontOnPage * 0.9 && avgFontSize > 14;

    // Detect paragraph gap (large vertical gap between lines)
    let hasParagraphGap = false;
    if (prevY !== null) {
      const gap = line.y - prevY;
      const expectedLineHeight = avgFontSize * 1.5;
      hasParagraphGap = gap > expectedLineHeight * 1.5;
    }

    // Detect bold/italic from font name
    const fontName = line.items[0]?.fontName || "";
    const isBold =
      fontName.toLowerCase().includes("bold") ||
      fontName.toLowerCase().includes("heavy");
    const isItalic =
      fontName.toLowerCase().includes("italic") ||
      fontName.toLowerCase().includes("oblique");

    // Detect alignment
    const firstX = line.items[0]?.x || 0;
    let alignment = AlignmentType.LEFT;
    if (firstX > 200) alignment = AlignmentType.CENTER;

    lines.push({
      text: text.trim(),
      fontSize: avgFontSize,
      isHeading,
      hasParagraphGap,
      isBold,
      isItalic,
      alignment,
    });

    prevY = line.y;
  }

  return lines;
}

// ==========================================
// Extract embedded images from a PDF page
// ==========================================
async function extractPageImage(pdfDoc, pageIndex, scale) {
  const page = await pdfDoc.getPage(pageIndex + 1);
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  await page.render({ canvasContext: ctx, viewport }).promise;

  const blob = await new Promise((resolve) => {
    canvas.toBlob(resolve, "image/png", 1.0);
  });

  canvas.remove();

  const arrayBuffer = await blob.arrayBuffer();
  return new Uint8Array(arrayBuffer);
}

// ==========================================
// Build Word document from extracted content
// ==========================================
function buildWordDocument(pages, settings) {
  const {
    includeImages = false,
    preserveFormatting = true,
    pageImages = [],
  } = settings;

  const docSections = [];

  for (let p = 0; p < pages.length; p++) {
    const pageLines = pages[p];
    const paragraphs = [];

    // If image mode — add full page image
    if (includeImages && pageImages[p]) {
      const { Paragraph: P, ImageRun } = require("docx");

      paragraphs.push(
        new Paragraph({
          children: [
            new ImageRun({
              data: pageImages[p],
              transformation: {
                width: 595, // A4 width in points
                height: 842, // A4 height in points
              },
            }),
          ],
        }),
      );
    }

    // Add text content
    let currentParagraphRuns = [];

    for (let i = 0; i < pageLines.length; i++) {
      const line = pageLines[i];

      if (!line.text) {
        // Empty line — flush current paragraph
        if (currentParagraphRuns.length > 0) {
          paragraphs.push(
            new Paragraph({
              children: currentParagraphRuns,
              alignment: preserveFormatting
                ? line.alignment
                : AlignmentType.LEFT,
            }),
          );
          currentParagraphRuns = [];
        }
        paragraphs.push(new Paragraph({ children: [] }));
        continue;
      }

      // Heading
      if (line.isHeading && preserveFormatting) {
        // Flush previous
        if (currentParagraphRuns.length > 0) {
          paragraphs.push(
            new Paragraph({
              children: currentParagraphRuns,
            }),
          );
          currentParagraphRuns = [];
        }

        paragraphs.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [
              new TextRun({
                text: line.text,
                bold: true,
                size: Math.round(line.fontSize * 2),
              }),
            ],
            alignment: line.alignment,
          }),
        );
        continue;
      }

      // Paragraph gap — start new paragraph
      if (line.hasParagraphGap && currentParagraphRuns.length > 0) {
        paragraphs.push(
          new Paragraph({
            children: currentParagraphRuns,
            alignment: preserveFormatting
              ? pageLines[i - 1]?.alignment
              : AlignmentType.LEFT,
          }),
        );
        currentParagraphRuns = [];
      }

      // Add text run
      const fontSize = preserveFormatting ? Math.round(line.fontSize * 2) : 24;

      currentParagraphRuns.push(
        new TextRun({
          text: currentParagraphRuns.length > 0 ? " " + line.text : line.text,
          bold: preserveFormatting ? line.isBold : false,
          italics: preserveFormatting ? line.isItalic : false,
          size: fontSize,
        }),
      );
    }

    // Flush remaining
    if (currentParagraphRuns.length > 0) {
      paragraphs.push(
        new Paragraph({
          children: currentParagraphRuns,
        }),
      );
    }

    // Add page break between pages (except last)
    if (p < pages.length - 1 && paragraphs.length > 0) {
      paragraphs.push(
        new Paragraph({
          children: [new PageBreak()],
        }),
      );
    }

    docSections.push(...paragraphs);
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 12240, // 8.5 inches in twips
              height: 15840, // 11 inches in twips
            },
            margin: {
              top: 1440,
              right: 1440,
              bottom: 1440,
              left: 1440,
            },
          },
        },
        children: docSections,
      },
    ],
  });

  return doc;
}

// ==========================================
// MAIN: Convert PDF to Word
// ==========================================
export async function pdfToWord(file, settings = {}, onProgress) {
  const {
    mode = "text", // "text" | "formatted" | "image"
  } = settings;

  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) })
    .promise;
  const totalPages = pdfDoc.numPages;

  if (onProgress) onProgress(10);

  // Extract text from all pages
  const allPages = [];

  for (let i = 0; i < totalPages; i++) {
    if (onProgress) {
      onProgress(10 + Math.round((i / totalPages) * 60));
    }

    const pageLines = await extractPageText(pdfDoc, i);
    allPages.push(pageLines);
  }

  if (onProgress) onProgress(75);

  // Extract page images if image mode
  const pageImages = [];

  if (mode === "image") {
    for (let i = 0; i < totalPages; i++) {
      if (onProgress) {
        onProgress(75 + Math.round((i / totalPages) * 15));
      }

      const imageData = await extractPageImage(pdfDoc, i, 2);
      pageImages.push(imageData);
    }
  }

  if (onProgress) onProgress(90);

  // Build document
  const doc = buildWordDocument(allPages, {
    includeImages: mode === "image",
    preserveFormatting: mode !== "text",
    pageImages,
  });

  // Generate docx blob
  const blob = await Packer.toBlob(doc);

  if (onProgress) onProgress(95);

  return blob;
}

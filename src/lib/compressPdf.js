// src/lib/compressPdf.js

import { PDFDocument } from "pdf-lib";
import { pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// ==========================================
// Cache
// ==========================================
let cachedFileRef = null;
let cachedPdfDoc = null;

async function loadPdf(file) {
  if (cachedFileRef === file && cachedPdfDoc) {
    return cachedPdfDoc;
  }
  const arrayBuffer = await file.arrayBuffer();
  cachedPdfDoc = await pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) })
    .promise;
  cachedFileRef = file;
  return cachedPdfDoc;
}

function clearCache() {
  cachedFileRef = null;
  cachedPdfDoc = null;
}

// ==========================================
// Render page to JPEG
// ==========================================
async function renderPageToImage(srcPdf, pageIndex, scale, quality) {
  const page = await srcPdf.getPage(pageIndex + 1);
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  await page.render({ canvasContext: ctx, viewport }).promise;

  const blob = await new Promise((resolve) => {
    canvas.toBlob(resolve, "image/jpeg", quality);
  });

  canvas.remove();
  return blob;
}

// ==========================================
// Build compressed PDF from JPEG pages
// ==========================================
async function buildCompressedPdf(file, scale, quality) {
  const srcPdf = await loadPdf(file);
  const totalPages = srcPdf.numPages;
  const newPdf = await PDFDocument.create();

  for (let i = 0; i < totalPages; i++) {
    const blob = await renderPageToImage(srcPdf, i, scale, quality);
    const imageBytes = await blob.arrayBuffer();
    const image = await newPdf.embedJpg(imageBytes);

    const srcPage = await srcPdf.getPage(i + 1);
    const vp = srcPage.getViewport({ scale: 1 });

    const page = newPdf.addPage([vp.width, vp.height]);
    page.drawImage(image, { x: 0, y: 0, width: vp.width, height: vp.height });
  }

  const pdfBytes = await newPdf.save();
  return pdfBytes;
}

// ==========================================
// Lossless re-save (strips metadata, unused objects)
// ==========================================
async function resavePdf(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer, {
    ignoreEncryption: true,
  });

  pdfDoc.setTitle("");
  pdfDoc.setAuthor("");
  pdfDoc.setSubject("");
  pdfDoc.setKeywords([]);
  pdfDoc.setProducer("");
  pdfDoc.setCreator("");

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

// ==========================================
// Get original file as bytes (for fallback)
// ==========================================
async function getOriginalBytes(file) {
  const arrayBuffer = await file.arrayBuffer();
  return new Uint8Array(arrayBuffer);
}

// ==========================================
// Quick size check
// ==========================================
async function getSize(file, scale, quality) {
  const bytes = await buildCompressedPdf(file, scale, quality);
  return { size: bytes.length, bytes };
}

// ==========================================
// SAFETY: Never return file larger than original
// Picks the smallest result from all attempts
// ==========================================
function pickSmallest(originalSize, ...results) {
  // Filter out null/undefined
  const valid = results.filter((r) => r && r.length > 0);

  if (valid.length === 0) return null;

  // Sort by size, smallest first
  valid.sort((a, b) => a.length - b.length);

  // Return smallest that is actually smaller than original
  for (const bytes of valid) {
    if (bytes.length < originalSize) {
      return bytes;
    }
  }

  // Everything is bigger — return the smallest anyway
  // (the processing page will show "could not compress further")
  return valid[0];
}

// ==========================================
// Binary search quality at given scale
// ==========================================
async function searchQuality(
  file,
  scale,
  targetSize,
  originalSize,
  minQ,
  maxQ,
  maxAttempts,
  onProgress,
  pStart,
  pEnd,
) {
  let lowQ = minQ;
  let highQ = maxQ;
  let bestBytes = null;
  let bestSize = Infinity;

  for (let i = 0; i < maxAttempts; i++) {
    const midQ = (lowQ + highQ) / 2;

    if (onProgress) {
      onProgress(pStart + Math.round((i / maxAttempts) * (pEnd - pStart)));
    }

    const { size, bytes } = await getSize(file, scale, midQ);

    // Only consider results smaller than original
    if (size < originalSize) {
      // Under target and best quality
      if (size <= targetSize && size > bestSize) {
        // Prefer largest file under target (best quality)
      }

      if (size <= targetSize) {
        if (!bestBytes || size > (bestBytes.length || 0)) {
          bestBytes = bytes;
          bestSize = size;
        }
      }

      // Track any result under original as fallback
      if (!bestBytes || (size <= targetSize && size > bestSize)) {
        bestBytes = bytes;
        bestSize = size;
      }
    }

    // Close enough
    if (
      size <= targetSize &&
      size >= targetSize * 0.85 &&
      size < originalSize
    ) {
      return { bytes, size };
    }

    if (size > targetSize) {
      highQ = midQ;
    } else {
      lowQ = midQ;
    }

    if (highQ - lowQ < 0.003) break;
  }

  return { bytes: bestBytes, size: bestSize };
}

// ==========================================
// PRESET COMPRESSION
// ==========================================
export async function compressPDF(file, settings = {}, onProgress) {
  const { level = "medium" } = settings;
  const originalSize = file.size;

  const ranges = {
    minimal: { min: 0.1, max: 0.2 },
    high: { min: 0.3, max: 0.5 },
    medium: { min: 0.5, max: 0.7 },
    low: { min: 0.7, max: 0.9 },
  };

  const range = ranges[level] || ranges.medium;

  // ==================================
  // Step 0: Always start with lossless re-save
  // ==================================
  if (onProgress) onProgress(5);

  const resavedBytes = await resavePdf(file);
  const resavedSize = resavedBytes.length;
  const resavedReduction = (originalSize - resavedSize) / originalSize;

  if (onProgress) onProgress(10);

  // ==================================
  // MINIMAL (10-20%): Prefer lossless
  // ==================================
  if (level === "minimal") {
    // If re-save achieves 10-20%, perfect
    if (resavedReduction >= range.min && resavedReduction <= range.max) {
      if (onProgress) onProgress(95);
      clearCache();
      return resavedBytes;
    }

    // If re-save achieves MORE than 20%, still return it (lossless is always preferred)
    if (resavedReduction > range.max) {
      if (onProgress) onProgress(95);
      clearCache();
      return resavedBytes;
    }

    // If re-save gives < 10%, try gentle JPEG
    const targetSize = Math.round(originalSize * (1 - range.min));
    const scaleAttempts = [3.0, 2.5, 2.0, 1.5];

    for (let s = 0; s < scaleAttempts.length; s++) {
      if (onProgress)
        onProgress(15 + Math.round((s / scaleAttempts.length) * 60));

      const { size, bytes } = await getSize(file, scaleAttempts[s], 0.99);

      // Must be smaller than original!
      if (size >= originalSize) continue;

      const reduction = (originalSize - size) / originalSize;

      if (reduction >= range.min && reduction <= range.max) {
        if (onProgress) onProgress(95);
        clearCache();
        return bytes;
      }

      // If over-compresses at this scale, try higher scale
      if (reduction > range.max) continue;

      // If under-compresses, search quality
      if (reduction < range.min) {
        const result = await searchQuality(
          file,
          scaleAttempts[s],
          targetSize,
          originalSize,
          0.9,
          0.99,
          5,
          onProgress,
          60,
          85,
        );

        if (result.bytes && result.size < originalSize) {
          const r = (originalSize - result.size) / originalSize;
          if (r >= range.min && r <= range.max) {
            clearCache();
            return result.bytes;
          }
        }
      }
    }

    // Fallback: return re-saved or original (whichever is smaller)
    if (onProgress) onProgress(95);
    clearCache();
    return pickSmallest(
      originalSize,
      resavedBytes,
      await getOriginalBytes(file),
    );
  }

  // ==================================
  // RECOMMENDED (30-50%)
  // ==================================
  if (level === "high") {
    if (onProgress) onProgress(15);

    const targetSize = Math.round(originalSize * (1 - 0.4));

    // Check if re-save already achieves this range
    if (resavedReduction >= range.min && resavedReduction <= range.max) {
      clearCache();
      return resavedBytes;
    }

    // Probe
    const probe1 = await getSize(file, 1.5, 0.85);
    if (onProgress) onProgress(25);

    // JPEG is bigger than original — this PDF doesn't benefit from JPEG
    if (probe1.size >= originalSize) {
      // Try lower quality
      const probe2 = await getSize(file, 1.0, 0.5);
      if (onProgress) onProgress(35);

      if (probe2.size >= originalSize) {
        // Even medium quality makes it bigger — try low
        const probe3 = await getSize(file, 0.7, 0.2);
        if (onProgress) onProgress(45);

        if (probe3.size >= originalSize) {
          // Nothing works — return re-saved version
          clearCache();
          return pickSmallest(
            originalSize,
            resavedBytes,
            await getOriginalBytes(file),
          );
        }

        // probe3 works — search around scale=0.7
        const result = await searchQuality(
          file,
          0.7,
          targetSize,
          originalSize,
          0.1,
          0.5,
          6,
          onProgress,
          50,
          85,
        );

        clearCache();
        return pickSmallest(originalSize, result.bytes, resavedBytes);
      }

      // probe2 works — search around scale=1.0
      const result = await searchQuality(
        file,
        1.0,
        targetSize,
        originalSize,
        0.3,
        0.8,
        6,
        onProgress,
        40,
        85,
      );

      clearCache();
      return pickSmallest(originalSize, result.bytes, resavedBytes);
    }

    const probe1Reduction = (originalSize - probe1.size) / originalSize;

    if (probe1Reduction > range.max) {
      // Over-compresses — use higher scale
      const result = await searchQuality(
        file,
        2.5,
        targetSize,
        originalSize,
        0.7,
        0.99,
        6,
        onProgress,
        30,
        70,
      );

      if (result.bytes && result.size < originalSize) {
        const r = (originalSize - result.size) / originalSize;
        if (r >= range.min && r <= range.max) {
          clearCache();
          return result.bytes;
        }
      }

      const result2 = await searchQuality(
        file,
        3.0,
        targetSize,
        originalSize,
        0.8,
        0.99,
        5,
        onProgress,
        70,
        88,
      );

      clearCache();
      return pickSmallest(
        originalSize,
        result.bytes,
        result2.bytes,
        resavedBytes,
      );
    }

    if (probe1Reduction < range.min) {
      const result = await searchQuality(
        file,
        1.0,
        targetSize,
        originalSize,
        0.3,
        0.8,
        6,
        onProgress,
        30,
        70,
      );

      if (result.bytes && result.size < originalSize) {
        const r = (originalSize - result.size) / originalSize;
        if (r >= range.min) {
          clearCache();
          return pickSmallest(originalSize, result.bytes, resavedBytes);
        }
      }

      const result2 = await searchQuality(
        file,
        0.7,
        targetSize,
        originalSize,
        0.1,
        0.6,
        5,
        onProgress,
        70,
        88,
      );

      clearCache();
      return pickSmallest(
        originalSize,
        result.bytes,
        result2.bytes,
        resavedBytes,
      );
    }

    // Normal case
    const result = await searchQuality(
      file,
      1.5,
      targetSize,
      originalSize,
      0.5,
      0.95,
      8,
      onProgress,
      30,
      88,
    );

    clearCache();
    return pickSmallest(originalSize, result.bytes, resavedBytes);
  }

  // ==================================
  // STRONG (50-70%)
  // ==================================
  if (level === "medium") {
    if (onProgress) onProgress(15);

    const targetSize = Math.round(originalSize * (1 - 0.6));

    if (resavedReduction >= range.min && resavedReduction <= range.max) {
      clearCache();
      return resavedBytes;
    }

    const probe1 = await getSize(file, 1.0, 0.5);
    if (onProgress) onProgress(25);

    if (probe1.size >= originalSize) {
      // JPEG makes it bigger — try harder
      const probe2 = await getSize(file, 0.6, 0.15);
      if (onProgress) onProgress(35);

      if (probe2.size >= originalSize) {
        clearCache();
        return pickSmallest(
          originalSize,
          resavedBytes,
          await getOriginalBytes(file),
        );
      }

      const result = await searchQuality(
        file,
        0.6,
        targetSize,
        originalSize,
        0.05,
        0.4,
        6,
        onProgress,
        40,
        88,
      );

      clearCache();
      return pickSmallest(originalSize, result.bytes, resavedBytes);
    }

    const probe1Reduction = (originalSize - probe1.size) / originalSize;

    if (probe1Reduction > range.max) {
      const result = await searchQuality(
        file,
        2.0,
        targetSize,
        originalSize,
        0.4,
        0.9,
        8,
        onProgress,
        30,
        88,
      );
      clearCache();
      return pickSmallest(originalSize, result.bytes, resavedBytes);
    }

    if (probe1Reduction < range.min) {
      const result = await searchQuality(
        file,
        0.6,
        targetSize,
        originalSize,
        0.05,
        0.4,
        8,
        onProgress,
        30,
        88,
      );
      clearCache();
      return pickSmallest(originalSize, result.bytes, resavedBytes);
    }

    const result = await searchQuality(
      file,
      1.0,
      targetSize,
      originalSize,
      0.2,
      0.8,
      8,
      onProgress,
      30,
      88,
    );

    clearCache();
    return pickSmallest(originalSize, result.bytes, resavedBytes);
  }

  // ==================================
  // MAXIMUM (70-90%)
  // ==================================
  if (level === "low") {
    if (onProgress) onProgress(15);

    const targetSize = Math.round(originalSize * (1 - 0.8));

    if (resavedReduction >= range.min && resavedReduction <= range.max) {
      clearCache();
      return resavedBytes;
    }

    const probe1 = await getSize(file, 0.8, 0.2);
    if (onProgress) onProgress(25);

    if (probe1.size >= originalSize) {
      const probe2 = await getSize(file, 0.4, 0.05);
      if (onProgress) onProgress(35);

      if (probe2.size >= originalSize) {
        clearCache();
        return pickSmallest(
          originalSize,
          resavedBytes,
          await getOriginalBytes(file),
        );
      }

      const result = await searchQuality(
        file,
        0.4,
        targetSize,
        originalSize,
        0.01,
        0.2,
        6,
        onProgress,
        40,
        88,
      );

      clearCache();
      return pickSmallest(originalSize, result.bytes, resavedBytes);
    }

    const probe1Reduction = (originalSize - probe1.size) / originalSize;

    if (probe1Reduction > range.max) {
      const result = await searchQuality(
        file,
        1.5,
        targetSize,
        originalSize,
        0.1,
        0.6,
        8,
        onProgress,
        30,
        88,
      );
      clearCache();
      return pickSmallest(originalSize, result.bytes, resavedBytes);
    }

    if (probe1Reduction < range.min) {
      const scaleAttempts = [0.5, 0.4, 0.3, 0.2];

      for (let s = 0; s < scaleAttempts.length; s++) {
        if (onProgress)
          onProgress(30 + Math.round((s / scaleAttempts.length) * 30));

        const result = await searchQuality(
          file,
          scaleAttempts[s],
          targetSize,
          originalSize,
          0.01,
          0.3,
          5,
          onProgress,
          60,
          88,
        );

        if (result.bytes && result.size < originalSize) {
          const r = (originalSize - result.size) / originalSize;
          if (r >= range.min) {
            clearCache();
            return pickSmallest(originalSize, result.bytes, resavedBytes);
          }
        }
      }

      const fallback = await buildCompressedPdf(file, 0.2, 0.05);
      clearCache();
      return pickSmallest(originalSize, fallback, resavedBytes);
    }

    const result = await searchQuality(
      file,
      0.8,
      targetSize,
      originalSize,
      0.05,
      0.5,
      8,
      onProgress,
      30,
      88,
    );

    clearCache();
    return pickSmallest(originalSize, result.bytes, resavedBytes);
  }

  // Fallback
  clearCache();
  return pickSmallest(originalSize, resavedBytes, await getOriginalBytes(file));
}

// ==========================================
// TARGET SIZE COMPRESSION
// ==========================================
export async function compressPDFToSize(file, targetSizeBytes, onProgress) {
  const originalSize = file.size;

  if (targetSizeBytes >= originalSize) {
    return await getOriginalBytes(file);
  }

  if (onProgress) onProgress(5);

  // Step 1: Lossless re-save
  const resavedBytes = await resavePdf(file);

  if (resavedBytes.length <= targetSizeBytes) {
    if (onProgress) onProgress(95);
    return resavedBytes;
  }

  if (onProgress) onProgress(10);

  // Step 2: Probe
  const probeHigh = await getSize(file, 1.0, 0.9);
  if (onProgress) onProgress(15);

  // If JPEG at high quality is bigger than original, this PDF type is problematic
  if (probeHigh.size >= originalSize) {
    // Try progressively lower settings
    const attempts = [
      { s: 0.8, q: 0.5 },
      { s: 0.6, q: 0.3 },
      { s: 0.5, q: 0.2 },
      { s: 0.4, q: 0.1 },
      { s: 0.3, q: 0.05 },
      { s: 0.2, q: 0.03 },
    ];

    for (let i = 0; i < attempts.length; i++) {
      if (onProgress) onProgress(20 + Math.round((i / attempts.length) * 60));

      const { size, bytes } = await getSize(file, attempts[i].s, attempts[i].q);

      if (size <= targetSizeBytes && size < originalSize) {
        clearCache();
        return bytes;
      }
    }

    // Can't reach target — return smallest possible
    if (onProgress) onProgress(90);
    const smallest = await buildCompressedPdf(file, 0.15, 0.01);
    clearCache();

    return pickSmallest(originalSize, smallest, resavedBytes);
  }

  const probeLow = await getSize(file, 1.0, 0.1);
  if (onProgress) onProgress(20);

  // Step 3: Find right scale
  let scale = 1.0;

  if (probeLow.size > targetSizeBytes) {
    const scaleAttempts = [0.7, 0.5, 0.4, 0.3, 0.2, 0.15];

    for (let s = 0; s < scaleAttempts.length; s++) {
      if (onProgress)
        onProgress(20 + Math.round((s / scaleAttempts.length) * 10));

      const test = await getSize(file, scaleAttempts[s], 0.1);

      if (test.size <= targetSizeBytes && test.size < originalSize) {
        scale = scaleAttempts[s];
        break;
      }
    }

    if (scale === 1.0) scale = 0.15;
  }

  // If easily compressible, use higher scale for better quality
  if (probeHigh.size <= targetSizeBytes && probeHigh.size < originalSize) {
    const highScales = [2.0, 1.8, 1.5, 1.3];

    for (const hs of highScales) {
      const test = await getSize(file, hs, 0.9);
      if (test.size <= targetSizeBytes && test.size < originalSize) {
        scale = hs;
        break;
      }
    }
  }

  if (onProgress) onProgress(35);

  // Step 4: Binary search
  const result = await searchQuality(
    file,
    scale,
    targetSizeBytes,
    originalSize,
    0.01,
    0.99,
    10,
    onProgress,
    35,
    88,
  );

  // Step 5: Fallback
  if (
    !result.bytes ||
    result.size > targetSizeBytes ||
    result.size >= originalSize
  ) {
    const lastResorts = [
      { s: 0.3, q: 0.05 },
      { s: 0.2, q: 0.03 },
      { s: 0.15, q: 0.01 },
    ];

    for (const lr of lastResorts) {
      const { size, bytes } = await getSize(file, lr.s, lr.q);
      if (size <= targetSizeBytes && size < originalSize) {
        clearCache();
        return bytes;
      }
    }
  }

  if (onProgress) onProgress(95);
  clearCache();

  // Final safety — never return bigger file
  if (result.bytes && result.size < originalSize) {
    return result.bytes;
  }

  return pickSmallest(originalSize, result.bytes, resavedBytes);
}

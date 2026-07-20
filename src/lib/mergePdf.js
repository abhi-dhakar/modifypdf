import { PDFDocument } from "pdf-lib";

/**
 * Merges multiple PDF files into a single PDF document.
 * @param {File[]} files - Array of PDF File objects to merge
 * @returns {Promise<Uint8Array>} - Merged PDF as bytes
 */
export async function mergePDF(files) {
  if (!files || files.length < 2) {
    throw new Error("At least 2 PDF files are required to merge.");
  }

  const mergedPdf = await PDFDocument.create();

  for (const file of files) {
    let pdf;
    try {
      const arrayBuffer = await file.arrayBuffer();
      pdf = await PDFDocument.load(arrayBuffer, {
        // Provide helpful error if PDF is encrypted
        ignoreEncryption: false,
      });
    } catch (err) {
      throw new Error(
        `Could not read "${file.name}". The file may be corrupted or password-protected.`,
      );
    }

    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  return mergedPdf.save();
}

/**
 * fileStore.js — Client-side in-memory store for passing file data
 * between pages (upload page → processing page).
 *
 * This is intentionally a simple module-level store because:
 * - It only runs on the client (browser)
 * - Files cannot be serialized to URL params or localStorage
 * - The data lifetime is one browser session / navigation
 *
 * ⚠️ Do NOT use this on the server — serverless functions get
 * fresh module instances per request, so stored values won't persist.
 */

// ---------------------------------------------------------------------------
// Files store
// ---------------------------------------------------------------------------
/** @type {File[]} */
let storedFiles = [];

/** @param {File[]} files */
export const setStoredFiles = (files) => {
  storedFiles = files;
};

/** @returns {File[]} */
export const getStoredFiles = () => storedFiles;

export const clearStoredFiles = () => {
  storedFiles = [];
};

// ---------------------------------------------------------------------------
// Split settings
// ---------------------------------------------------------------------------
/** @type {any|null} */
let splitSettings = null;

/** @param {any} settings */
export const setSplitSettings = (settings) => {
  splitSettings = settings;
};
export const getSplitSettings = () => splitSettings;
export const clearSplitSettings = () => {
  splitSettings = null;
};

// ---------------------------------------------------------------------------
// Rotate settings
// ---------------------------------------------------------------------------
/** @type {any|null} */
let rotateSettings = null;

export const setRotateSettings = (settings) => {
  rotateSettings = settings;
};
export const getRotateSettings = () => rotateSettings;
export const clearRotateSettings = () => {
  rotateSettings = null;
};

// ---------------------------------------------------------------------------
// JPG to PDF settings
// ---------------------------------------------------------------------------
/** @type {any|null} */
let jpgToPdfSettings = null;

export const setJpgToPdfSettings = (settings) => {
  jpgToPdfSettings = settings;
};
export const getJpgToPdfSettings = () => jpgToPdfSettings;
export const clearJpgToPdfSettings = () => {
  jpgToPdfSettings = null;
};

// ---------------------------------------------------------------------------
// PDF to JPG settings
// ---------------------------------------------------------------------------
/** @type {any|null} */
let pdfToJpgSettings = null;

export const setPdfToJpgSettings = (settings) => {
  pdfToJpgSettings = settings;
};
export const getPdfToJpgSettings = () => pdfToJpgSettings;
export const clearPdfToJpgSettings = () => {
  pdfToJpgSettings = null;
};

// ---------------------------------------------------------------------------
// Compress settings
// ---------------------------------------------------------------------------
/** @type {any|null} */
let compressSettings = null;

export const setCompressSettings = (settings) => {
  compressSettings = settings;
};
export const getCompressSettings = () => compressSettings;
export const clearCompressSettings = () => {
  compressSettings = null;
};

// ---------------------------------------------------------------------------
// PDF to Word settings
// ---------------------------------------------------------------------------
/** @type {any|null} */
let pdfToWordSettings = null;

export const setPdfToWordSettings = (settings) => {
  pdfToWordSettings = settings;
};
export const getPdfToWordSettings = () => pdfToWordSettings;
export const clearPdfToWordSettings = () => {
  pdfToWordSettings = null;
};

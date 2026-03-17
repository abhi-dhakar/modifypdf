// src/lib/fileStore.js

let storedFiles = [];
let splitSettings = null;
let rotateSettings = null;
let jpgToPdfSettings = null;
let pdfToJpgSettings = null;
let compressSettings = null;
let pdfToWordSettings = null;

export const setStoredFiles = (files) => {
  storedFiles = files;
};

export const getStoredFiles = () => {
  return storedFiles;
};

export const clearStoredFiles = () => {
  storedFiles = [];
};

// Split
export const setSplitSettings = (settings) => {
  splitSettings = settings;
};

export const getSplitSettings = () => {
  return splitSettings;
};

export const clearSplitSettings = () => {
  splitSettings = null;
};

// Rotate
export const setRotateSettings = (settings) => {
  rotateSettings = settings;
};

export const getRotateSettings = () => {
  return rotateSettings;
};

export const clearRotateSettings = () => {
  rotateSettings = null;
};

// JPG to PDF
export const setJpgToPdfSettings = (settings) => {
  jpgToPdfSettings = settings;
};

export const getJpgToPdfSettings = () => {
  return jpgToPdfSettings;
};

export const clearJpgToPdfSettings = () => {
  jpgToPdfSettings = null;
};

// PDF to JPG
export const setPdfToJpgSettings = (settings) => {
  pdfToJpgSettings = settings;
};

export const getPdfToJpgSettings = () => {
  return pdfToJpgSettings;
};

export const clearPdfToJpgSettings = () => {
  pdfToJpgSettings = null;
};

// Compress
export const setCompressSettings = (settings) => {
  compressSettings = settings;
};

export const getCompressSettings = () => {
  return compressSettings;
};

export const clearCompressSettings = () => {
  compressSettings = null;
};


// PDF to Word
export const setPdfToWordSettings = (settings) => {
  pdfToWordSettings = settings;
};

export const getPdfToWordSettings = () => {
  return pdfToWordSettings;
};

export const clearPdfToWordSettings = () => {
  pdfToWordSettings = null;
};
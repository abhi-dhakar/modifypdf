// src/lib/fileStore.js

let storedFiles = [];
let splitSettings = null;
let rotateSettings = null;
let jpgToPdfSettings = null;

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

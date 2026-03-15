// src/lib/fileStore.js

let storedFiles = [];
let splitSettings = null;

export const setStoredFiles = (files) => {
  storedFiles = files;
};

export const getStoredFiles = () => {
  return storedFiles;
};

export const clearStoredFiles = () => {
  storedFiles = [];
};

// Split specific
export const setSplitSettings = (settings) => {
  splitSettings = settings;
};

export const getSplitSettings = () => {
  return splitSettings;
};

export const clearSplitSettings = () => {
  splitSettings = null;
};

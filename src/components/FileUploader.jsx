// src/components/FileUploader.jsx
"use client";

import { useDropzone } from "react-dropzone";

export default function FileUploader({ accept, files, setFiles }) {
  const onDrop = (acceptedFiles) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple: true,
  });

  return (
    <div
      {...getRootProps()}
      className={`cursor-pointer border-[3px] border-dashed border-nb-ink p-8 text-center transition-all duration-150 sm:p-12 lg:p-16 ${ isDragActive ? "-translate-y-1 bg-nb-lemon shadow-nb" : "bg-nb-cream hover:-translate-y-0.5 hover:bg-nb-cream-deep hover:shadow-nb-sm" }`}
    >
      <input {...getInputProps()} />
      <div
        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center border-[3px] border-nb-ink bg-nb-paper text-2xl shadow-nb-xs"
        aria-hidden="true"
      >
        ☁️
      </div>
      <p className="font-display text-lg tracking-tight text-nb-ink">
        {files.length > 0 ? "Add more files" : "Drag & drop files here"}
      </p>
      <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-nb-ink-soft">
        or tap to select files
      </p>

      {/* Mobile tap hint — only shown on touch devices */}
      <p className="mt-3 inline-block border-2 border-nb-ink bg-nb-lemon px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-nb-ink sm:hidden">
        Tap anywhere to browse
      </p>
    </div>
  );
}

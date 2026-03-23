// src/app/jpg-to-pdf/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import SortableImageList from "@/components/SortableImageList";
import { setStoredFiles, setJpgToPdfSettings } from "@/lib/fileStore";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  Star,
  ImagePlus,
  SlidersHorizontal,
  Download,
  ChevronDown,
  FileImage,
  Layers,
  RotateCw,
  Maximize2,
} from "lucide-react";

export const metadata = {
  title: "JPG to PDF Converter Online Free - ModifyPDF",
  description:
    "Convert JPG images to PDF in seconds. No signup, no watermark, 100% free.",
  alternates: {
    canonical: "/jpg-to-pdf",
  },
};

export default function JpgToPDF() {
  const [files, setFiles] = useState([]);
  const [rotations, setRotations] = useState({});
  const [pageSize, setPageSize] = useState("fit");
  const [orientation, setOrientation] = useState("auto");
  const [margin, setMargin] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => setFiles((prev) => [...prev, ...acceptedFiles]),
    accept: { "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"] },
    multiple: true,
  });

  const handleConvert = () => {
    if (files.length === 0) {
      alert("Upload at least one image");
      return;
    }
    setStoredFiles(files);
    setJpgToPdfSettings({ pageSize, orientation, margin, rotations });
    router.push("/jpg-to-pdf/processing");
  };

  const faqs = [
    {
      q: "What image formats are supported?",
      a: "ModifyPDF supports JPG, JPEG, and PNG formats. You can mix different formats in a single conversion.",
    },
    {
      q: "Can I convert multiple images to one PDF?",
      a: "Yes! Upload as many images as you need. Each image becomes one page in the PDF. You can drag to reorder them before converting.",
    },
    {
      q: "Will my image quality be reduced?",
      a: "No. Images are embedded in the PDF at their original resolution. Quality is fully preserved.",
    },
    {
      q: "Is there a limit on how many images I can convert?",
      a: "You can convert up to 50 images at once. For larger batches, simply run multiple conversions.",
    },
    {
      q: "Can I rotate images before converting?",
      a: "Yes! Each image card has a rotate button. You can rotate individual images 90° at a time before converting.",
    },
    {
      q: "Is my data safe?",
      a: "Absolutely. Files are processed securely and deleted immediately after conversion. We never store or share your images.",
    },
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: "100% Private",
      desc: "Files deleted immediately after conversion. Never stored.",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      desc: "Convert dozens of images to PDF in just seconds.",
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      icon: Layers,
      title: "Multi-Image PDF",
      desc: "Combine unlimited images into a single, organized PDF.",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: RotateCw,
      title: "Rotate & Reorder",
      desc: "Drag to reorder pages and rotate images before converting.",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: Maximize2,
      title: "Custom Page Size",
      desc: "A4, Letter, fit-to-image and more. Full control over layout.",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      icon: Smartphone,
      title: "Mobile Friendly",
      desc: "Works perfectly on phones and tablets. No app needed.",
      color: "text-pink-600",
      bg: "bg-pink-50",
    },
  ];

  return (
    <>
      <ToolLayout
        title="JPG to PDF"
        description="Convert JPG and PNG images into a PDF document."
      >
        {/* Upload area */}
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-xl cursor-pointer
            p-8 sm:p-12 lg:p-16 text-center
            transition-colors duration-200
            ${
              isDragActive
                ? "border-blue-500 bg-blue-50"
                : "border-blue-400 bg-gray-100 hover:bg-gray-50"
            }
          `}
        >
          <input {...getInputProps()} />
          <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🖼️</div>
          <p className="font-medium text-sm sm:text-base">
            {files.length > 0 ? "Add more images" : "Drag & drop images here"}
          </p>
          <p className="text-gray-500 mt-2 text-xs sm:text-sm">
            Supports JPG, JPEG, PNG
          </p>
          <p className="sm:hidden text-xs text-blue-500 mt-3 font-medium">
            Tap anywhere to browse
          </p>
        </div>

        {/* Sortable image list */}
        <SortableImageList
          files={files}
          setFiles={setFiles}
          rotations={rotations}
          setRotations={setRotations}
        />

        {/* Settings */}
        {files.length > 0 && (
          <div className="mt-6 bg-white border rounded-lg p-4 sm:p-5">
            <p className="text-sm font-medium text-gray-700 mb-4">Settings</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-gray-500 block mb-1">
                  Page Size
                </label>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <optgroup label="Auto">
                    <option value="fit">Fit to Image</option>
                  </optgroup>
                  <optgroup label="Standard (A Series)">
                    <option value="a3">A3 — 297 × 420 mm</option>
                    <option value="a4">A4 — 210 × 297 mm</option>
                    <option value="a5">A5 — 148 × 210 mm</option>
                  </optgroup>
                  <optgroup label="Standard (B Series)">
                    <option value="b4">B4 — 250 × 353 mm</option>
                    <option value="b5">B5 — 176 × 250 mm</option>
                  </optgroup>
                  <optgroup label="US Sizes">
                    <option value="letter">Letter — 8.5 × 11 in</option>
                    <option value="legal">Legal — 8.5 × 14 in</option>
                    <option value="tabloid">Tabloid — 11 × 17 in</option>
                    <option value="executive">
                      Executive — 7.25 × 10.5 in
                    </option>
                  </optgroup>
                  <optgroup label="Photo Sizes">
                    <option value="photo4x6">Photo 4 × 6 in</option>
                    <option value="photo5x7">Photo 5 × 7 in</option>
                    <option value="postcard">Postcard — 100 × 148 mm</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">
                  Orientation
                </label>
                <select
                  value={orientation}
                  onChange={(e) => setOrientation(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  disabled={pageSize === "fit"}
                >
                  <option value="auto">Auto (based on image)</option>
                  <option value="portrait">Portrait ↕</option>
                  <option value="landscape">Landscape ↔</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">
                  Margin: {margin}px
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={margin}
                  onChange={(e) => setMargin(Number(e.target.value))}
                  className="w-full mt-1"
                />
                <div className="flex justify-between text-[10px] text-gray-400">
                  <span>None</span>
                  <span>Large</span>
                </div>
              </div>
            </div>

            {pageSize !== "fit" && (
              <p className="text-xs text-gray-400 mt-3">
                📐{" "}
                {orientation === "landscape"
                  ? "Landscape"
                  : orientation === "portrait"
                    ? "Portrait"
                    : "Auto orientation"}{" "}
                — images will be centered and scaled to fit within the page
              </p>
            )}
          </div>
        )}

        {/* Convert button */}
        {files.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={handleConvert}
              className="bg-blue-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg
                         hover:bg-blue-700 font-medium transition-colors touch-manipulation
                         text-sm sm:text-base"
            >
              Convert {files.length} Image{files.length !== 1 ? "s" : ""} to PDF
            </button>
            <button
              onClick={() => {
                setFiles([]);
                setRotations({});
              }}
              className="text-gray-500 hover:text-red-500 text-sm underline transition-colors touch-manipulation"
            >
              Clear all
            </button>
          </div>
        )}
      </ToolLayout>

      {/* ── SEO Content Section ── */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-1">
        {/* How it works */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            How to Convert JPG to PDF
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: ImagePlus,
                step: "1",
                title: "Upload Images",
                desc: "Drag & drop your JPG or PNG files, or tap to browse. Add as many as you need.",
                color: "text-blue-600",
                bg: "bg-blue-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-80"
                  >
                    <rect
                      x="5"
                      y="10"
                      width="45"
                      height="40"
                      rx="4"
                      fill="#dbeafe"
                      stroke="#93c5fd"
                      strokeWidth="2"
                    />
                    <rect
                      x="20"
                      y="18"
                      width="45"
                      height="40"
                      rx="4"
                      fill="#bfdbfe"
                      stroke="#60a5fa"
                      strokeWidth="2"
                    />
                    <circle cx="18" cy="25" r="5" fill="#93c5fd" />
                    <path
                      d="M10 42 L22 30 L32 40 L42 28 L55 42"
                      stroke="#60a5fa"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                icon: SlidersHorizontal,
                step: "2",
                title: "Reorder & Adjust",
                desc: "Drag to reorder pages, rotate images, and choose your page size and margin.",
                color: "text-purple-600",
                bg: "bg-purple-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-80"
                  >
                    <rect
                      x="8"
                      y="8"
                      width="28"
                      height="36"
                      rx="3"
                      fill="#ede9fe"
                      stroke="#a78bfa"
                      strokeWidth="2"
                    />
                    <rect
                      x="44"
                      y="16"
                      width="28"
                      height="36"
                      rx="3"
                      fill="#ddd6fe"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                    />
                    <path
                      d="M36 26 L44 26"
                      stroke="#8b5cf6"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      markerEnd="url(#arr)"
                    />
                    <line
                      x1="14"
                      y1="20"
                      x2="30"
                      y2="20"
                      stroke="#a78bfa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="14"
                      y1="26"
                      x2="30"
                      y2="26"
                      stroke="#a78bfa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="14"
                      y1="32"
                      x2="24"
                      y2="32"
                      stroke="#a78bfa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                icon: Download,
                step: "3",
                title: "Download PDF",
                desc: "Click convert and instantly download your images merged into a single PDF.",
                color: "text-green-600",
                bg: "bg-green-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-80"
                  >
                    <rect
                      x="15"
                      y="5"
                      width="38"
                      height="48"
                      rx="4"
                      fill="#dcfce7"
                      stroke="#86efac"
                      strokeWidth="2"
                    />
                    <rect
                      x="20"
                      y="5"
                      width="38"
                      height="48"
                      rx="4"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="2"
                    />
                    <line
                      x1="39"
                      y1="18"
                      x2="39"
                      y2="36"
                      stroke="#16a34a"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M31 30 L39 38 L47 30"
                      stroke="#16a34a"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="30"
                      y1="42"
                      x2="48"
                      y2="42"
                      stroke="#16a34a"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`bg-white border rounded-xl p-5 text-center`}
                >
                  {item.svg}
                  <div
                    className={`inline-flex items-center gap-1.5 ${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3`}
                  >
                    <Icon size={12} />
                    Step {item.step}
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Features */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 text-center">
            Why Use ModifyPDF?
          </h2>
          <p className="text-gray-500 text-sm text-center mb-6">
            The fastest and most flexible free JPG to PDF converter online.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border rounded-xl p-4 flex gap-3 items-start hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} p-2.5 rounded-lg shrink-0`}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Use cases */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            Popular Use Cases
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              {
                svg: (
                  <svg viewBox="0 0 48 48" className="w-10 h-10 mx-auto mb-2">
                    <rect
                      x="6"
                      y="4"
                      width="36"
                      height="40"
                      rx="4"
                      fill="#dbeafe"
                      stroke="#93c5fd"
                      strokeWidth="2"
                    />
                    <line
                      x1="13"
                      y1="16"
                      x2="35"
                      y2="16"
                      stroke="#60a5fa"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="13"
                      y1="22"
                      x2="35"
                      y2="22"
                      stroke="#60a5fa"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="13"
                      y1="28"
                      x2="25"
                      y2="28"
                      stroke="#60a5fa"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="34" cy="34" r="8" fill="#3b82f6" />
                    <line
                      x1="34"
                      y1="30"
                      x2="34"
                      y2="34"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="34" cy="36" r="1" fill="white" />
                  </svg>
                ),
                label: "Scan to PDF",
                desc: "Turn scanned photos into shareable PDFs",
              },
              {
                svg: (
                  <svg viewBox="0 0 48 48" className="w-10 h-10 mx-auto mb-2">
                    <rect
                      x="4"
                      y="8"
                      width="18"
                      height="14"
                      rx="2"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="26"
                      y="8"
                      width="18"
                      height="14"
                      rx="2"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="4"
                      y="26"
                      width="18"
                      height="14"
                      rx="2"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="26"
                      y="26"
                      width="18"
                      height="14"
                      rx="2"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M22 18 L26 18"
                      stroke="#16a34a"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M22 33 L26 33"
                      stroke="#16a34a"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
                label: "Photo Albums",
                desc: "Combine holiday or event photos",
              },
              {
                svg: (
                  <svg viewBox="0 0 48 48" className="w-10 h-10 mx-auto mb-2">
                    <rect
                      x="8"
                      y="6"
                      width="32"
                      height="36"
                      rx="3"
                      fill="#ede9fe"
                      stroke="#a78bfa"
                      strokeWidth="2"
                    />
                    <rect
                      x="14"
                      y="12"
                      width="20"
                      height="12"
                      rx="2"
                      fill="#ddd6fe"
                    />
                    <line
                      x1="14"
                      y1="28"
                      x2="34"
                      y2="28"
                      stroke="#a78bfa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="14"
                      y1="33"
                      x2="28"
                      y2="33"
                      stroke="#a78bfa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
                label: "Portfolios",
                desc: "Package artwork and design work",
              },
              {
                svg: (
                  <svg viewBox="0 0 48 48" className="w-10 h-10 mx-auto mb-2">
                    <rect
                      x="6"
                      y="8"
                      width="36"
                      height="28"
                      rx="3"
                      fill="#fef9c3"
                      stroke="#fde047"
                      strokeWidth="2"
                    />
                    <path
                      d="M14 22 L20 16 L26 22 L34 14"
                      stroke="#ca8a04"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <circle cx="14" cy="22" r="2" fill="#ca8a04" />
                    <line
                      x1="10"
                      y1="40"
                      x2="38"
                      y2="40"
                      stroke="#fde047"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
                label: "Reports",
                desc: "Screenshots and charts into reports",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white border rounded-xl p-4 text-center hover:shadow-sm transition-shadow"
              >
                {item.svg}
                <p className="font-semibold text-gray-800 text-xs sm:text-sm">
                  {item.label}
                </p>
                <p className="text-xs text-gray-400 mt-1 hidden sm:block">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map((item, i) => (
              <div
                key={i}
                className="bg-white border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-3
                             px-4 sm:px-5 py-4 text-left touch-manipulation"
                >
                  <div className="flex items-center gap-3">
                    <FileImage size={16} className="text-blue-500 shrink-0" />
                    <span className="font-medium text-sm sm:text-base text-gray-800">
                      {item.q}
                    </span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-gray-400 shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-4 sm:px-5 pb-4 animate-fadeIn">
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed pl-7">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer note */}
        <p className="text-xs text-gray-400 text-center pb-8">
          ModifyPDF — Free online PDF tools. No sign-up required.
        </p>
      </div>
    </>
  );
}

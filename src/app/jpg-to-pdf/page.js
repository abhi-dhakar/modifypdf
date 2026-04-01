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
  ImagePlus,
  SlidersHorizontal,
  Download,
  ChevronDown,
  FileImage,
  Layers,
  RotateCw,
  Maximize2,
  Image as ImageIcon,
  Settings2,
} from "lucide-react";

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
      color: "text-amber-600",
      bg: "bg-amber-50",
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
        description="Convert JPG and PNG images into a PDF document instantly."
      >
        {/* Upload area */}
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-2xl cursor-pointer
            p-8 sm:p-14 lg:p-20 text-center flex flex-col items-center justify-center
            transition-colors duration-200 min-h-[250px]
            ${
              isDragActive
                ? "border-[#4A70A9] bg-blue-50"
                : "border-gray-300 bg-gray-50 hover:bg-gray-100"
            }
          `}
        >
          <input {...getInputProps()} aria-label="Upload Images" />
          <div className="w-16 h-16 bg-white border border-gray-200 text-[#4A70A9] rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform duration-300">
            <ImageIcon size={30} strokeWidth={2} />
          </div>
          <p className="font-bold text-lg sm:text-xl text- mb-2">
            {files.length > 0 ? "Add more images" : "Drag & drop images here"}
          </p>
          <p className="text-gray-500 text-sm sm:text-base">
            Supports JPG, JPEG, and PNG
          </p>
          <button className="mt-6 bg-[#4A70A9] text-white px-8 py-3 rounded-xl text-sm sm:text-base font-bold shadow-md pointer-events-none min-h-[48px]">
            {files.length > 0 ? "Select More Images" : "Select Images"}
          </button>
        </div>

        {/* Sortable image list */}
        <div className="mt-6 text-left">
          <SortableImageList
            files={files}
            setFiles={setFiles}
            rotations={rotations}
            setRotations={setRotations}
          />
        </div>

        {/* Settings */}
        {files.length > 0 && (
          <div className="mt-6 bg-white border border-gray-200 shadow-sm rounded-2xl p-5 sm:p-6 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-4">
              <Settings2 size={20} className="text-[#4A70A9]" />
              <p className="text-base font-bold text-gray-900">
                Document Settings
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                  Page Size
                </label>
                {/* ✅ FIXED: text-base to prevent iOS Auto-zoom & min-h-[48px] */}
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-base font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4A70A9] bg-white min-h-[48px]"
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
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                  Orientation
                </label>
                {/* ✅ FIXED: text-base to prevent iOS Auto-zoom & min-h-[48px] */}
                <select
                  value={orientation}
                  onChange={(e) => setOrientation(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-base font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4A70A9] bg-white min-h-[48px] disabled:bg-gray-100 disabled:text-gray-400"
                  disabled={pageSize === "fit"}
                >
                  <option value="auto">Auto (based on image)</option>
                  <option value="portrait">Portrait ↕</option>
                  <option value="landscape">Landscape ↔</option>
                </select>
              </div>

              <div>
                <label className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  <span>Margin</span>
                  <span className="text-black bg-blue-200 px-2 py-0.5 rounded-md">
                    {margin}px
                  </span>
                </label>
                <div className="py-2">
                  {/* ✅ FIXED: Larger padding area for slider touch target */}
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={margin}
                    onChange={(e) => setMargin(Number(e.target.value))}
                    className="w-full accent-[#4A70A9] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-bold text-gray-400 mt-2 uppercase">
                    <span>None</span>
                    <span>Large</span>
                  </div>
                </div>
              </div>
            </div>

            {pageSize !== "fit" && (
              <div className="mt-4 bg-blue-50 border border-blue-100 rounded-lg p-3 flex items-start gap-2">
                <Maximize2
                  size={16}
                  className="text-[#4A70A9] shrink-0 mt-0.5"
                />
                <p className="text-sm font-medium text-[#4A70A9]">
                  {orientation === "landscape"
                    ? "Landscape"
                    : orientation === "portrait"
                      ? "Portrait"
                      : "Auto orientation"}{" "}
                  — images will be centered and scaled to fit neatly within the
                  selected page size.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Convert button */}
        {files.length > 0 && (
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
            {/* ✅ FIXED: Big touch target min-h-[54px] */}
            <button
              onClick={handleConvert}
              className="w-full sm:w-auto bg-[#4A70A9] text-white px-8 py-4 rounded-xl shadow-md min-h-[54px]
                         hover:bg-[#3a5a80] font-bold transition-all touch-manipulation active:scale-[0.98]
                         text-base flex items-center justify-center gap-2"
            >
              Convert {files.length} Image{files.length !== 1 ? "s" : ""} to PDF
            </button>
            <button
              onClick={() => {
                setFiles([]);
                setRotations({});
              }}
              className="text-gray-500 hover:text-red-600 font-bold text-sm underline transition-colors touch-manipulation min-h-[48px] px-4"
            >
              Clear all images
            </button>
          </div>
        )}
      </ToolLayout>

      {/* ━━ SEO Content Section ━━ */}
      <article className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        {/* How it works */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            How to Convert JPG to PDF
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: ImagePlus,
                step: "1",
                title: "Upload Images",
                desc: "Drag & drop your JPG or PNG files, or tap to browse. Add as many as you need.",
                color: "text-blue-600",
                bg: "bg-blue-50",
              },
              {
                icon: SlidersHorizontal,
                step: "2",
                title: "Reorder & Adjust",
                desc: "Drag to reorder pages, rotate images, and choose your page size and margin.",
                color: "text-purple-600",
                bg: "bg-purple-50",
              },
              {
                icon: Download,
                step: "3",
                title: "Download PDF",
                desc: "Click convert and instantly download your images merged into a single PDF.",
                color: "text-green-600",
                bg: "bg-green-50",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-14 h-14 mx-auto ${item.bg} ${item.color} rounded-full flex items-center justify-center mb-4`}
                  >
                    <Icon size={28} />
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 ${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wide`}
                  >
                    Step {item.step}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Features */}
        <section className="mb-12 sm:mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Why Use ModifyPDF?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              The fastest and most flexible free JPG to PDF converter online.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 items-start hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}
                  >
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-3 max-w-3xl mx-auto">
            {faqs.map((item, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  // ✅ FIXED: Touch Target min-h-[54px]
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left touch-manipulation min-h-[54px]"
                  aria-expanded={openFaq === i}
                >
                  <div className="flex items-center gap-3">
                    <FileImage size={20} className="text-blue-500 shrink-0" />
                    <span className="font-bold text-base text-gray-900">
                      {item.q}
                    </span>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-gray-400 shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 pt-1 animate-in fade-in duration-200">
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed pl-8">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer note */}
        <p className="text-sm text-gray-500 font-medium text-center pb-8 border-t border-gray-200 pt-8">
          ModifyPDF — Free online PDF tools. No sign-up required.
        </p>
      </article>
    </>
  );
}

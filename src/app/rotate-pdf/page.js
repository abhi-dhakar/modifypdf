// src/app/rotate-pdf/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import { setStoredFiles, setRotateSettings } from "@/lib/fileStore";
import dynamic from "next/dynamic";

const RotatePageSelector = dynamic(
  () => import("@/components/RotatePageSelector"),
  { ssr: false }
);
import {
  ShieldCheck,
  Zap,
  Smartphone,
  RotateCw,
  MousePointerClick,
  Download,
  ChevronDown,
  FileText,
  Scan,
  Printer,
  Layout,
} from "lucide-react";

export const metadata = {
  title: "Rotate PDF Pages Online Free - ModifyPDF",
  description:
    "Rotate PDF pages easily. Fix orientation in seconds with no watermark.",
  alternates: {
    canonical: "/rotate-pdf",
  },
};

export default function RotatePDF() {
  const [file, setFile] = useState(null);
  const [rotations, setRotations] = useState({});
  const [openFaq, setOpenFaq] = useState(null);
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
        setRotations({});
      }
    },
    accept: { "application/pdf": [] },
    multiple: false,
  });

  const handleRotate = () => {
    if (!file) {
      alert("Upload a PDF first");
      return;
    }
    if (Object.keys(rotations).length === 0) {
      alert("Rotate at least one page");
      return;
    }
    setStoredFiles([file]);
    setRotateSettings({ rotations });
    router.push("/rotate-pdf/processing");
  };

  const removeFile = () => {
    setFile(null);
    setRotations({});
  };
  const rotatedCount = Object.keys(rotations).length;

  const features = [
    {
      icon: RotateCw,
      title: "Per-Page Control",
      desc: "Rotate individual pages independently — no need to rotate the whole document.",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: MousePointerClick,
      title: "Visual Page Preview",
      desc: "See a live thumbnail of each page as you rotate. What you see is what you get.",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: ShieldCheck,
      title: "100% Private",
      desc: "Files are deleted immediately after processing. Never stored or shared.",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Zap,
      title: "Instant Processing",
      desc: "Rotations are applied in seconds regardless of document length.",
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      icon: Smartphone,
      title: "Mobile Friendly",
      desc: "Fully optimized for phones and tablets. No app or software required.",
      color: "text-pink-600",
      bg: "bg-pink-50",
    },
    {
      icon: Download,
      title: "Free Download",
      desc: "No watermarks, no sign-up, no limits. Download your rotated PDF instantly.",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
  ];

  const faqs = [
    {
      q: "Can I rotate only specific pages?",
      a: "Yes! Use the left and right buttons on each page card to rotate individual pages. You can rotate some pages 90°, others 180°, and leave the rest untouched.",
    },
    {
      q: "What rotation angles are supported?",
      a: "You can rotate pages by 90°, 180°, or 270° in either direction. The rotation buttons cycle through these values — just click until you reach the angle you want.",
    },
    {
      q: "Will rotating a PDF reduce its quality?",
      a: "No. Rotation is a metadata operation — the actual content of the PDF is not re-encoded or compressed in any way. Quality is fully preserved.",
    },
    {
      q: "Can I rotate all pages at once?",
      a: "Yes! Use the 'All Left' or 'All Right' buttons at the top to apply the same rotation to every page simultaneously.",
    },
    {
      q: "Is there a page limit for rotation?",
      a: "No limit. You can rotate any number of pages in PDFs up to 100MB in size.",
    },
    {
      q: "Can I rotate a PDF on my phone?",
      a: "Absolutely. ModifyPDF is fully optimized for iOS and Android mobile browsers. No app download needed.",
    },
  ];

  const useCases = [
    {
      icon: Scan,
      label: "Scanned Docs",
      desc: "Fix upside-down scanned documents",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: FileText,
      label: "Contracts",
      desc: "Correct page orientation in contracts",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: Printer,
      label: "Print Ready",
      desc: "Prepare pages for correct printing",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Layout,
      label: "Presentations",
      desc: "Fix slide orientation before sharing",
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
  ];

  return (
    <>
      <ToolLayout
        title="Rotate PDF"
        description="Rotate individual pages or all pages of your PDF."
      >
        {/* Upload area */}
        {!file ? (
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
            <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">☁️</div>
            <p className="font-medium text-sm sm:text-base">
              Drag & drop a PDF file here
            </p>
            <p className="text-gray-500 mt-2 text-xs sm:text-sm">
              or tap to select file
            </p>
            <p className="sm:hidden text-xs text-blue-500 mt-3 font-medium">
              Tap anywhere to browse
            </p>
          </div>
        ) : (
          <div className="bg-white border rounded-lg p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium text-sm sm:text-base truncate">
                {file.name}
              </p>
              <p className="text-xs sm:text-sm text-gray-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <button
              onClick={removeFile}
              className="text-red-500 hover:text-red-700 text-sm underline shrink-0 touch-manipulation"
            >
              Remove
            </button>
          </div>
        )}

        {file && (
          <>
            <RotatePageSelector
              file={file}
              rotations={rotations}
              setRotations={setRotations}
            />

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={handleRotate}
                disabled={rotatedCount === 0}
                className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium transition-colors
                  text-sm sm:text-base touch-manipulation
                  ${
                    rotatedCount > 0
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-blue-600 text-white opacity-40 cursor-not-allowed"
                  }`}
              >
                Apply Rotation ({rotatedCount} page
                {rotatedCount !== 1 ? "s" : ""})
              </button>
              <button
                onClick={removeFile}
                className="text-gray-500 hover:text-red-500 text-sm underline transition-colors touch-manipulation"
              >
                Start over
              </button>
            </div>
          </>
        )}
      </ToolLayout>

      {/* ── SEO Content Section ── */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-1">
        {/* How it works */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            How to Rotate a PDF
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                step: "1",
                title: "Upload Your PDF",
                desc: "Drag & drop your PDF or tap to browse. All pages load as visual thumbnails.",
                color: "text-blue-600",
                bg: "bg-blue-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="20"
                      y="8"
                      width="32"
                      height="42"
                      rx="4"
                      fill="#dbeafe"
                      stroke="#93c5fd"
                      strokeWidth="2"
                    />
                    <line
                      x1="28"
                      y1="20"
                      x2="44"
                      y2="20"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="28"
                      y1="26"
                      x2="44"
                      y2="26"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="28"
                      y1="32"
                      x2="38"
                      y2="32"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="58" cy="46" r="10" fill="#3b82f6" />
                    <line
                      x1="58"
                      y1="41"
                      x2="58"
                      y2="46"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="54"
                      y1="44"
                      x2="58"
                      y2="48"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="62"
                      y1="44"
                      x2="58"
                      y2="48"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                step: "2",
                title: "Rotate Pages",
                desc: "Click Left or Right on individual pages, or use 'All Left / All Right' for the whole document.",
                color: "text-purple-600",
                bg: "bg-purple-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    {/* Page being rotated */}
                    <rect
                      x="25"
                      y="10"
                      width="30"
                      height="38"
                      rx="3"
                      fill="#ede9fe"
                      stroke="#a78bfa"
                      strokeWidth="2"
                      transform="rotate(-15 40 29)"
                    />
                    <rect
                      x="25"
                      y="10"
                      width="30"
                      height="38"
                      rx="3"
                      fill="#ddd6fe"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      transform="rotate(5 40 29)"
                    />
                    {/* Rotation arrow */}
                    <path
                      d="M15 20 Q10 30 15 40"
                      stroke="#8b5cf6"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 37 L15 41 L19 38"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M65 20 Q70 30 65 40"
                      stroke="#8b5cf6"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M68 23 L65 19 L61 22"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                step: "3",
                title: "Download PDF",
                desc: "Click Apply Rotation and download your corrected PDF instantly — no quality loss.",
                color: "text-green-600",
                bg: "bg-green-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="22"
                      y="6"
                      width="32"
                      height="42"
                      rx="4"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="2"
                    />
                    <line
                      x1="30"
                      y1="18"
                      x2="46"
                      y2="18"
                      stroke="#86efac"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="30"
                      y1="24"
                      x2="46"
                      y2="24"
                      stroke="#86efac"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="30"
                      y1="30"
                      x2="40"
                      y2="30"
                      stroke="#86efac"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="58" cy="46" r="10" fill="#16a34a" />
                    <line
                      x1="58"
                      y1="40"
                      x2="58"
                      y2="46"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M54 44 L58 48 L62 44"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="54"
                      y1="50"
                      x2="62"
                      y2="50"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border rounded-xl p-5 text-center"
              >
                {item.svg}
                <div
                  className={`inline-flex items-center gap-1.5 ${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3`}
                >
                  Step {item.step}
                </div>
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 text-center">
            Why Use ModifyPDF to Rotate PDFs?
          </h2>
          <p className="text-gray-500 text-sm text-center mb-6">
            Precise page-by-page rotation with a live visual preview.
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
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-white border rounded-xl p-4 text-center hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3`}
                  >
                    <Icon size={22} />
                  </div>
                  <p className="font-semibold text-gray-800 text-xs sm:text-sm">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 hidden sm:block">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Rotation angles visual */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            Supported Rotation Angles
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                angle: 0,
                label: "0°",
                desc: "Original",
                color: "text-gray-600",
                bg: "bg-gray-50",
                border: "border-gray-200",
              },
              {
                angle: 90,
                label: "90°",
                desc: "Quarter turn right",
                color: "text-blue-600",
                bg: "bg-blue-50",
                border: "border-blue-200",
              },
              {
                angle: 180,
                label: "180°",
                desc: "Upside down",
                color: "text-purple-600",
                bg: "bg-purple-50",
                border: "border-purple-200",
              },
              {
                angle: 270,
                label: "270°",
                desc: "Quarter turn left",
                color: "text-green-600",
                bg: "bg-green-50",
                border: "border-green-200",
              },
            ].map((item) => (
              <div
                key={item.angle}
                className={`bg-white border-2 ${item.border} rounded-xl p-4 text-center`}
              >
                <div
                  className={`w-12 h-16 mx-auto mb-3 ${item.bg} border-2 ${item.border} rounded-lg flex items-center justify-center`}
                  style={{ transform: `rotate(${item.angle}deg)` }}
                >
                  <div className="flex flex-col gap-1 w-7">
                    <div
                      className={`h-1 rounded ${item.color.replace("text", "bg")}`}
                    />
                    <div
                      className={`h-1 rounded ${item.color.replace("text", "bg")} w-5`}
                    />
                    <div
                      className={`h-1 rounded ${item.color.replace("text", "bg")}`}
                    />
                  </div>
                </div>
                <p className={`font-bold text-lg ${item.color}`}>
                  {item.label}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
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
                  className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-4 text-left touch-manipulation"
                >
                  <div className="flex items-center gap-3">
                    <RotateCw size={15} className="text-blue-500 shrink-0" />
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

// src/app/page.js
import Link from "next/link";
import {
  Combine,
  Scissors,
  Archive,
  FileText,
  FileImage,
  RotateCw,
  ShieldCheck,
  Zap,
  Smartphone,
  ArrowRight,
  BookOpen,
  Clock,
} from "lucide-react";
import { getAllPosts } from "@/lib/mdx";

const tools = [
  {
    name: "Merge PDF",
    path: "/merge-pdf",
    icon: Combine,
    desc: "Combine multiple PDFs into one document. Drag to reorder before merging.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    badge: "Most Popular",
    badgeColor: "bg-blue-600",
    svg: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect
          x="8"
          y="10"
          width="28"
          height="38"
          rx="4"
          fill="#dbeafe"
          stroke="#93c5fd"
          strokeWidth="1.5"
        />
        <rect
          x="22"
          y="18"
          width="28"
          height="38"
          rx="4"
          fill="#bfdbfe"
          stroke="#60a5fa"
          strokeWidth="1.5"
        />
        <rect
          x="36"
          y="26"
          width="28"
          height="38"
          rx="4"
          fill="#93c5fd"
          stroke="#3b82f6"
          strokeWidth="1.5"
        />
        <path
          d="M72 40 L88 40"
          stroke="#3b82f6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M84 35 L89 40 L84 45"
          stroke="#3b82f6"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="92"
          y="16"
          width="24"
          height="48"
          rx="4"
          fill="#3b82f6"
          stroke="#1d4ed8"
          strokeWidth="1.5"
        />
        <line
          x1="98"
          y1="28"
          x2="110"
          y2="28"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="98"
          y1="34"
          x2="110"
          y2="34"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="98"
          y1="40"
          x2="110"
          y2="40"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="98"
          y1="46"
          x2="106"
          y2="46"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Split PDF",
    path: "/split-pdf",
    icon: Scissors,
    desc: "Extract pages or split a PDF into multiple files by page ranges.",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
    svg: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect
          x="10"
          y="8"
          width="30"
          height="62"
          rx="4"
          fill="#ede9fe"
          stroke="#a78bfa"
          strokeWidth="1.5"
        />
        <line
          x1="16"
          y1="22"
          x2="34"
          y2="22"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="29"
          x2="34"
          y2="29"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="36"
          x2="34"
          y2="36"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="43"
          x2="34"
          y2="43"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="50"
          x2="28"
          y2="50"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle
          cx="55"
          cy="30"
          r="7"
          fill="none"
          stroke="#8b5cf6"
          strokeWidth="2.5"
        />
        <circle
          cx="55"
          cy="50"
          r="7"
          fill="none"
          stroke="#8b5cf6"
          strokeWidth="2.5"
        />
        <line
          x1="61"
          y1="24"
          x2="90"
          y2="10"
          stroke="#8b5cf6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="61"
          y1="56"
          x2="90"
          y2="70"
          stroke="#8b5cf6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="55"
          y1="37"
          x2="55"
          y2="43"
          stroke="#8b5cf6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="94"
          y="6"
          width="22"
          height="28"
          rx="3"
          fill="#ddd6fe"
          stroke="#8b5cf6"
          strokeWidth="1.5"
        />
        <rect
          x="94"
          y="46"
          width="22"
          height="28"
          rx="3"
          fill="#ddd6fe"
          stroke="#8b5cf6"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    icon: Archive,
    desc: "Reduce PDF file size while keeping quality. Set a target size in MB or KB.",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "border-yellow-100",
    badge: "Smart Compress",
    badgeColor: "bg-yellow-500",
    svg: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect
          x="30"
          y="6"
          width="60"
          height="30"
          rx="4"
          fill="#fef9c3"
          stroke="#fde047"
          strokeWidth="1.5"
        />
        <line
          x1="38"
          y1="16"
          x2="82"
          y2="16"
          stroke="#fbbf24"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="38"
          y1="22"
          x2="82"
          y2="22"
          stroke="#fbbf24"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="38"
          y1="28"
          x2="68"
          y2="28"
          stroke="#fbbf24"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M55 38 L65 38"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M55 42 L65 42"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M57 46 L63 46"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M59 50 L61 50"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="38"
          y="54"
          width="44"
          height="22"
          rx="4"
          fill="#fbbf24"
          stroke="#d97706"
          strokeWidth="1.5"
        />
        <line
          x1="46"
          y1="62"
          x2="74"
          y2="62"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="46"
          y1="68"
          x2="68"
          y2="68"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    icon: FileText,
    desc: "Convert PDF files to editable Word documents (.docx) with layout preserved.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-100",
    svg: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect
          x="8"
          y="10"
          width="40"
          height="60"
          rx="4"
          fill="#e0e7ff"
          stroke="#a5b4fc"
          strokeWidth="1.5"
        />
        <line
          x1="15"
          y1="24"
          x2="41"
          y2="24"
          stroke="#a5b4fc"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="31"
          x2="41"
          y2="31"
          stroke="#a5b4fc"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="38"
          x2="41"
          y2="38"
          stroke="#a5b4fc"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="45"
          x2="35"
          y2="45"
          stroke="#a5b4fc"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M54 40 L70 40"
          stroke="#6366f1"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M66 35 L71 40 L66 45"
          stroke="#6366f1"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="74"
          y="10"
          width="40"
          height="60"
          rx="4"
          fill="#6366f1"
          stroke="#4338ca"
          strokeWidth="1.5"
        />
        <text x="82" y="35" fontSize="11" fontWeight="bold" fill="white">
          W
        </text>
        <line
          x1="82"
          y1="44"
          x2="106"
          y2="44"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="82"
          y1="50"
          x2="106"
          y2="50"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="82"
          y1="56"
          x2="96"
          y2="56"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    ),
  },
  {
    name: "Word to PDF",
    path: "/word-to-pdf",
    icon: FileText,
    desc: "Convert Word documents (.doc, .docx) to PDF format. Preserves formatting.",
    color: "text-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-100",
    svg: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect
          x="8"
          y="10"
          width="40"
          height="60"
          rx="4"
          fill="#2563eb"
          stroke="#1d4ed8"
          strokeWidth="1.5"
        />
        <text x="16" y="35" fontSize="11" fontWeight="bold" fill="white">
          W
        </text>
        <line
          x1="16"
          y1="44"
          x2="40"
          y2="44"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="16"
          y1="50"
          x2="40"
          y2="50"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="16"
          y1="56"
          x2="30"
          y2="56"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M54 40 L70 40"
          stroke="#3b82f6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M66 35 L71 40 L66 45"
          stroke="#3b82f6"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="74"
          y="10"
          width="40"
          height="60"
          rx="4"
          fill="#dbeafe"
          stroke="#93c5fd"
          strokeWidth="1.5"
        />
        <line
          x1="82"
          y1="24"
          x2="106"
          y2="24"
          stroke="#93c5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="82"
          y1="31"
          x2="106"
          y2="31"
          stroke="#93c5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="82"
          y1="38"
          x2="106"
          y2="38"
          stroke="#93c5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="82"
          y1="45"
          x2="96"
          y2="45"
          stroke="#93c5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    icon: FileImage,
    desc: "Convert JPG and PNG images into a PDF. Reorder, rotate, and set page size.",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-100",
    svg: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect
          x="6"
          y="8"
          width="30"
          height="24"
          rx="3"
          fill="#bbf7d0"
          stroke="#4ade80"
          strokeWidth="1.5"
        />
        <rect
          x="6"
          y="40"
          width="30"
          height="24"
          rx="3"
          fill="#86efac"
          stroke="#22c55e"
          strokeWidth="1.5"
        />
        <rect
          x="42"
          y="24"
          width="30"
          height="24"
          rx="3"
          fill="#4ade80"
          stroke="#16a34a"
          strokeWidth="1.5"
        />
        <circle cx="14" cy="16" r="3" fill="#4ade80" />
        <path
          d="M8 28 L15 20 L21 26 L27 18 L34 28"
          stroke="#22c55e"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="50" cy="32" r="3" fill="#16a34a" />
        <path
          d="M44 44 L52 36 L58 42 L64 34 L70 44"
          stroke="#15803d"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M80 40 L94 40"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M90 35 L95 40 L90 45"
          stroke="#16a34a"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="98"
          y="12"
          width="18"
          height="56"
          rx="3"
          fill="#16a34a"
          stroke="#15803d"
          strokeWidth="1.5"
        />
        <line
          x1="103"
          y1="24"
          x2="111"
          y2="24"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="103"
          y1="30"
          x2="111"
          y2="30"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="103"
          y1="36"
          x2="111"
          y2="36"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "PDF to JPG",
    path: "/pdf-to-jpg",
    icon: FileImage,
    desc: "Convert PDF pages to high-quality JPG or PNG images. Control resolution.",
    color: "text-pink-600",
    bg: "bg-pink-50",
    border: "border-pink-100",
    svg: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect
          x="8"
          y="10"
          width="36"
          height="60"
          rx="4"
          fill="#fce7f3"
          stroke="#f9a8d4"
          strokeWidth="1.5"
        />
        <line
          x1="15"
          y1="24"
          x2="37"
          y2="24"
          stroke="#f9a8d4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="30"
          x2="37"
          y2="30"
          stroke="#f9a8d4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="36"
          x2="37"
          y2="36"
          stroke="#f9a8d4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="42"
          x2="30"
          y2="42"
          stroke="#f9a8d4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M52 40 L66 40"
          stroke="#ec4899"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M62 35 L67 40 L62 45"
          stroke="#ec4899"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="70"
          y="8"
          width="22"
          height="18"
          rx="3"
          fill="#fbcfe8"
          stroke="#f472b6"
          strokeWidth="1.5"
        />
        <rect
          x="96"
          y="8"
          width="22"
          height="18"
          rx="3"
          fill="#f9a8d4"
          stroke="#ec4899"
          strokeWidth="1.5"
        />
        <rect
          x="70"
          y="32"
          width="22"
          height="18"
          rx="3"
          fill="#f472b6"
          stroke="#db2777"
          strokeWidth="1.5"
        />
        <rect
          x="96"
          y="32"
          width="22"
          height="18"
          rx="3"
          fill="#fbcfe8"
          stroke="#f472b6"
          strokeWidth="1.5"
        />
        <rect
          x="70"
          y="56"
          width="22"
          height="18"
          rx="3"
          fill="#fce7f3"
          stroke="#f9a8d4"
          strokeWidth="1.5"
        />
        <rect
          x="96"
          y="56"
          width="22"
          height="18"
          rx="3"
          fill="#f472b6"
          stroke="#db2777"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    name: "Rotate PDF",
    path: "/rotate-pdf",
    icon: RotateCw,
    desc: "Rotate individual pages or the entire PDF. Fix upside-down scanned documents.",
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-100",
    svg: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect
          x="35"
          y="12"
          width="32"
          height="42"
          rx="4"
          fill="#ffedd5"
          stroke="#fdba74"
          strokeWidth="1.5"
          transform="rotate(-15 51 33)"
        />
        <rect
          x="38"
          y="14"
          width="32"
          height="42"
          rx="4"
          fill="#fed7aa"
          stroke="#fb923c"
          strokeWidth="1.5"
          transform="rotate(-5 54 35)"
        />
        <rect
          x="42"
          y="16"
          width="32"
          height="42"
          rx="4"
          fill="#fdba74"
          stroke="#f97316"
          strokeWidth="1.5"
        />
        <line
          x1="50"
          y1="28"
          x2="66"
          y2="28"
          stroke="#ea580c"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="50"
          y1="34"
          x2="66"
          y2="34"
          stroke="#ea580c"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="50"
          y1="40"
          x2="60"
          y2="40"
          stroke="#ea580c"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M20 25 Q12 40 20 55"
          stroke="#f97316"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M17 51 L20 56 L25 53"
          stroke="#f97316"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M100 25 Q108 40 100 55"
          stroke="#f97316"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M103 29 L100 24 L95 27"
          stroke="#f97316"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const whyUs = [
  {
    icon: ShieldCheck,
    title: "100% Private",
    desc: "Files are processed securely and deleted immediately. Never stored or shared.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "All tools run instantly in your browser. No waiting, no queues.",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
  },
  {
    icon: Smartphone,
    title: "Works Everywhere",
    desc: "Fully optimized for desktop, tablet, and mobile. No app or software needed.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto">
      {/* ── Hero Section ── */}
      <div
        className="relative rounded-2xl sm:rounded-3xl mb-10 sm:mb-14 overflow-hidden
                bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950
                border border-white/10"
      >
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow blobs */}
        <div
          className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full
                  blur-3xl pointer-events-none"
        />
        <div
          className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full
                  blur-3xl pointer-events-none"
        />

        <div
          className="relative z-10 flex flex-col lg:flex-row items-center
                  gap-8 p-8 sm:p-12"
        >
          {/* ── Left: Text content ── */}
          <div className="flex-1 text-white">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 bg-blue-500/20 border
                      border-blue-400/30 text-blue-300 text-xs font-semibold
                      px-3 py-1.5 rounded-full mb-6"
            >
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
              Free PDF Tools — No Sign-up Required
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4">
              Edit PDFs the{" "}
              <span className="relative inline-block">
                <span
                  className="relative z-10 text-transparent bg-clip-text
                           bg-gradient-to-r from-blue-400 to-cyan-300"
                >
                  smart way.
                </span>
                <span
                  className="absolute -bottom-1 left-0 right-0 h-0.5
                           bg-gradient-to-r from-blue-400 to-cyan-300
                           rounded-full opacity-60"
                />
              </span>
            </h1>

            <p
              className="text-slate-300 text-sm sm:text-base leading-relaxed
                    mb-8 max-w-lg"
            >
              Merge, split, compress, convert and rotate PDFs instantly — all
              for free. No watermarks, no limits, no nonsense.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/merge-pdf"
                className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400
                     text-white font-bold text-sm px-5 py-3 rounded-xl
                     transition-all shadow-lg shadow-blue-500/30
                     hover:shadow-blue-400/40 hover:-translate-y-0.5"
              >
                <Combine size={16} /> Merge PDF
              </Link>
              <Link
                href="/compress-pdf"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20
                     text-white font-semibold text-sm px-5 py-3 rounded-xl
                     transition-all border border-white/15 hover:border-white/30"
              >
                <Archive size={16} /> Compress PDF
              </Link>
              <Link
                href="/pdf-to-word"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20
                     text-white font-semibold text-sm px-5 py-3 rounded-xl
                     transition-all border border-white/15 hover:border-white/30"
              >
                <FileText size={16} /> PDF to Word
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6">
              {[
                { value: "8+", label: "Free Tools" },
                { value: "100%", label: "Private" },
                { value: "0", label: "Sign-ups" },
                { value: "∞", label: "No Limits" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-3">
                  {i !== 0 && <div className="w-px h-8 bg-white/10" />}
                  <div>
                    <p className="text-xl font-black text-white leading-none">
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Floating PDF illustration ── */}
          <div
            className="hidden lg:flex shrink-0 w-72 h-64 relative items-center
                    justify-center"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-blue-500/10 rounded-2xl blur-xl" />

            {/* Stacked PDF cards */}
            <div className="relative w-full h-full">
              {/* Card 3 — back */}
              <div
                className="absolute top-8 right-4 w-36 h-48 bg-gradient-to-br
                        from-indigo-500/30 to-purple-500/20 border border-white/10
                        rounded-xl backdrop-blur-sm rotate-6 shadow-xl"
              >
                <div className="p-4 space-y-2 mt-6">
                  <div className="h-1.5 bg-white/20 rounded-full w-3/4" />
                  <div className="h-1.5 bg-white/20 rounded-full w-full" />
                  <div className="h-1.5 bg-white/20 rounded-full w-2/3" />
                  <div className="h-1.5 bg-white/20 rounded-full w-full" />
                  <div className="h-1.5 bg-white/20 rounded-full w-1/2" />
                </div>
              </div>

              {/* Card 2 — middle */}
              <div
                className="absolute top-4 left-8 w-36 h-48 bg-gradient-to-br
                        from-blue-500/30 to-cyan-500/20 border border-white/10
                        rounded-xl backdrop-blur-sm -rotate-3 shadow-xl"
              >
                <div className="p-4 space-y-2 mt-6">
                  <div className="h-1.5 bg-white/20 rounded-full w-full" />
                  <div className="h-1.5 bg-white/20 rounded-full w-3/4" />
                  <div className="h-1.5 bg-white/20 rounded-full w-full" />
                  <div className="h-1.5 bg-white/20 rounded-full w-1/2" />
                  <div className="h-1.5 bg-white/20 rounded-full w-2/3" />
                </div>
              </div>

              {/* Card 1 — front (main) */}
              <div
                className="absolute top-10 left-14 w-40 h-52 bg-gradient-to-br
                        from-white/15 to-white/5 border border-white/20
                        rounded-xl backdrop-blur-md shadow-2xl"
              >
                {/* PDF header bar */}
                <div
                  className="bg-blue-500/40 border-b border-white/10 px-4 py-2.5
                          rounded-t-xl flex items-center gap-2"
                >
                  <div
                    className="w-5 h-5 bg-blue-400/60 rounded flex items-center
                            justify-center"
                  >
                    <span className="text-[8px] font-black text-white">
                      PDF
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/30 rounded-full flex-1" />
                </div>
                {/* Content lines */}
                <div className="p-4 space-y-2.5">
                  <div className="h-2 bg-white/30 rounded-full w-3/4" />
                  <div className="h-1.5 bg-white/15 rounded-full w-full" />
                  <div className="h-1.5 bg-white/15 rounded-full w-5/6" />
                  <div className="h-1.5 bg-white/15 rounded-full w-full" />
                  <div className="h-2 bg-blue-400/40 rounded-full w-2/3 mt-3" />
                  <div className="h-1.5 bg-white/15 rounded-full w-full" />
                  <div className="h-1.5 bg-white/15 rounded-full w-4/5" />
                </div>
                {/* Checkmark badge */}
                <div
                  className="absolute -top-2 -right-2 w-7 h-7 bg-green-400
                          rounded-full flex items-center justify-center
                          shadow-lg shadow-green-400/30 border-2 border-slate-900"
                >
                  <span className="text-[10px] font-black text-white">✓</span>
                </div>
              </div>

              {/* Floating action badges */}
              <div
                className="absolute bottom-2 left-2 bg-yellow-400/90 text-yellow-900
                        text-[10px] font-black px-2.5 py-1 rounded-full shadow-lg
                        border border-yellow-300/50"
              >
                ⚡ Instant
              </div>
              <div
                className="absolute top-0 right-0 bg-green-400/90 text-green-900
                        text-[10px] font-black px-2.5 py-1 rounded-full shadow-lg
                        border border-green-300/50"
              >
                🔒 Private
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Tools Grid ── */}
      <div className="mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
          All PDF Tools
        </h2>
        <p className="text-gray-500 text-sm">
          8 free tools — no sign-up, no watermarks, no limits.
        </p>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
                      gap-4 sm:gap-5 mb-14 sm:mb-16"
      >
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link key={tool.path} href={tool.path} className="group block">
              <div
                className={`relative bg-white border-2 ${tool.border} rounded-2xl
                               overflow-hidden transition-all duration-200
                               hover:shadow-lg hover:-translate-y-0.5 active:scale-95
                               touch-manipulation h-full`}
              >
                {tool.badge && (
                  <div
                    className={`absolute top-3 right-3 z-10 ${tool.badgeColor}
                                   text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}
                  >
                    {tool.badge}
                  </div>
                )}
                <div
                  className={`${tool.bg} w-full h-28 sm:h-32 p-4
                                 flex items-center justify-center`}
                >
                  <div className="w-full h-full max-w-[160px]">{tool.svg}</div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div
                      className={`${tool.bg} ${tool.color} p-1.5 rounded-lg`}
                    >
                      <Icon size={15} />
                    </div>
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
                      {tool.name}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
                <div
                  className={`px-4 py-2.5 border-t ${tool.border} ${tool.bg}
                                 flex items-center justify-between`}
                >
                  <span className={`text-xs font-semibold ${tool.color}`}>
                    Use tool →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ── Why ModifyPDF ── */}
      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
          Why ModifyPDF?
        </h2>
        <p className="text-gray-500 text-sm">
          Built for speed, privacy, and simplicity.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14 sm:mb-16">
        {whyUs.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white border rounded-2xl p-5 flex gap-4 items-start
                         hover:shadow-sm transition-shadow"
            >
              <div
                className={`${item.bg} ${item.color} p-3 rounded-xl shrink-0`}
              >
                <Icon size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Blog Preview ── */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
            Latest from the Blog
          </h2>
          <p className="text-gray-500 text-sm">
            PDF tips, guides and tutorials.
          </p>
        </div>
        <Link
          href="/blog"
          className="hidden sm:flex items-center gap-1.5 text-sm text-blue-600
                     font-medium hover:gap-2.5 transition-all"
        >
          View all <ArrowRight size={15} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="bg-white border border-gray-200 rounded-xl p-5
                       hover:shadow-sm hover:border-blue-200 transition-all group"
          >
            <div
              className="inline-flex items-center gap-1 bg-blue-50 text-blue-600
                            text-xs font-medium px-2.5 py-1 rounded-full mb-3"
            >
              <BookOpen size={10} /> {post.tag || "Guide"}
            </div>
            <h3
              className="font-semibold text-gray-800 text-sm leading-snug mb-2
                           group-hover:text-blue-600 transition-colors line-clamp-2"
            >
              {post.title}
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Clock size={11} /> {post.readingTime}
            </div>
          </Link>
        ))}
      </div>

      <Link
        href="/blog"
        className="sm:hidden flex items-center justify-center gap-2 w-full
                   bg-white border border-gray-200 rounded-xl py-3 text-sm
                   text-blue-600 font-medium mb-14"
      >
        View all articles <ArrowRight size={15} />
      </Link>

      {/* ── About Section ── */}
      <div className="bg-white border rounded-2xl p-6 sm:p-8 mb-10 sm:mb-14">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
          About ModifyPDF
        </h2>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-4">
          ModifyPDF is a free, browser-based PDF toolkit built for everyone —
          students, professionals, and everyday users. Whether you need to merge
          a report, compress an attachment, or extract pages from a contract,
          ModifyPDF gets it done in seconds without any sign-up or software.
        </p>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-6">
          All processing happens on secure servers and your files are deleted
          immediately after conversion. Powerful PDF tools should be free, fast,
          and private — for everyone.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
          {[
            { value: "8+", label: "PDF Tools" },
            { value: "100%", label: "Free Forever" },
            { value: "0", label: "Sign-ups Required" },
            { value: "Instant", label: "File Deletion" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-black text-blue-600 mb-1">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Footer note ── */}
      <p className="text-xs text-gray-400 text-center pb-8">
        ModifyPDF — Free online PDF tools. No sign-up required.
      </p>
    </div>
  );
}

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
} from "lucide-react";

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
    badge: "Coming Soon",
    badgeColor: "bg-gray-400",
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
  return (
    <div className="max-w-6xl mx-auto">
      {/* ── Page heading ── */}
      <div className="mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          All PDF Tools
        </h1>
        <p className="text-gray-500 text-sm sm:text-base mt-1">
          Free online tools to modify, convert, and manage your PDF files. No
          sign-up required.
        </p>
      </div>

      {/* ── Tools Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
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
                {/* Badge */}
                {tool.badge && (
                  <div
                    className={`absolute top-3 right-3 z-10 ${tool.badgeColor}
                                   text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}
                  >
                    {tool.badge}
                  </div>
                )}

                {/* SVG illustration area */}
                <div
                  className={`${tool.bg} w-full h-28 sm:h-32 p-4 flex items-center justify-center`}
                >
                  <div className="w-full h-full max-w-[160px]">{tool.svg}</div>
                </div>

                {/* Card content */}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div
                      className={`${tool.bg} ${tool.color} p-1.5 rounded-lg`}
                    >
                      <Icon size={15} />
                    </div>
                    <h2 className="font-semibold text-gray-800 text-sm sm:text-base">
                      {tool.name}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>

                {/* Bottom action strip */}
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
      <div className="mt-14 sm:mt-16 mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
          Why ModifyPDF?
        </h2>
        <p className="text-gray-500 text-sm sm:text-base">
          Built for speed, privacy, and simplicity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 sm:mb-14">
        {whyUs.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white border rounded-2xl p-5 flex gap-4 items-start"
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

      {/* ── About Section ── */}
      <div className="bg-white border rounded-2xl p-6 sm:p-8 mb-10 sm:mb-14">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
          About ModifyPDF
        </h2>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-4">
          ModifyPDF is a free, browser-based PDF toolkit built for everyone —
          students, professionals, and everyday users. Whether you need to merge
          a report, compress an attachment, or extract a few pages from a
          contract, ModifyPDF gets it done in seconds without any sign-up or
          software installation.
        </p>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-6">
          All processing happens on secure servers and your files are deleted
          immediately after conversion. We believe powerful PDF tools should be
          free, fast, and private — for everyone.
        </p>

        {/* Stats */}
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

import ToolLayout from "@/components/ToolLayout";
import {
  Zap,
  ShieldCheck,
  Globe,
  Heart,
  Combine,
  Scissors,
  Archive,
  FileText,
  FileImage,
  RotateCw,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About ModifyPDF - Free PDF Tools",
  description:
    "Learn about ModifyPDF and our mission to provide free and secure PDF tools.",
  alternates: {
    canonical: "/about",
  },
};


export default function About() {
  const tools = [
    {
      name: "Merge PDF",
      path: "/merge-pdf",
      icon: Combine,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      name: "Split PDF",
      path: "/split-pdf",
      icon: Scissors,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      name: "Compress PDF",
      path: "/compress-pdf",
      icon: Archive,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      name: "PDF to Word",
      path: "/pdf-to-word",
      icon: FileText,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      name: "Word to PDF",
      path: "/word-to-pdf",
      icon: FileText,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      name: "JPG to PDF",
      path: "/jpg-to-pdf",
      icon: FileImage,
      color: "text-pink-500",
      bg: "bg-pink-50",
    },
    {
      name: "PDF to JPG",
      path: "/pdf-to-jpg",
      icon: FileImage,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      name: "Rotate PDF",
      path: "/rotate-pdf",
      icon: RotateCw,
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
  ];

  const values = [
    {
      icon: Zap,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      title: "Fast & Lightweight",
      desc: "Built on Next.js for instant page loads and snappy performance on any device.",
    },
    {
      icon: ShieldCheck,
      color: "text-green-600",
      bg: "bg-green-50",
      title: "Privacy First",
      desc: "No accounts, no file storage. Your documents are processed and deleted immediately.",
    },
    {
      icon: Globe,
      color: "text-blue-600",
      bg: "bg-blue-50",
      title: "Accessible to All",
      desc: "100% free with no hidden limits. Works on desktop, tablet, and mobile browsers.",
    },
    {
      icon: Heart,
      color: "text-red-500",
      bg: "bg-red-50",
      title: "Built with Care",
      desc: "Every tool is designed to be intuitive and reliable — no clutter, no confusion.",
    },
  ];

  return (
    <ToolLayout
      title="About ModifyPDF"
      description="Free, fast, and private PDF tools for everyone."
    >
      <div className="max-w-3xl">
        {/* Hero banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 mb-8 text-white">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full mb-4">
            🚀 Built in India
          </div>
          <h2 className="text-2xl font-bold mb-3">PDF tools that just work.</h2>
          <p className="text-blue-100 text-sm leading-relaxed max-w-lg">
            ModifyPDF was created to give everyone access to powerful PDF tools
            — for free, without sign-ups, without watermarks, and without
            complexity. Just upload, process, and download.
          </p>
        </div>

        {/* Story */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <h2 className="text-base font-semibold text-gray-800 mb-3">
            The Story
          </h2>
          <div className="text-sm text-gray-500 leading-relaxed flex flex-col gap-3">
            <p>
              ModifyPDF started as a personal project by{" "}
              <span className="font-medium text-gray-700">Abhishek Nagar</span>,
              frustrated by PDF tools that were slow, required sign-ups, added
              watermarks, or charged for basic operations.
            </p>
            <p>
              The goal was simple: build something fast, private, and genuinely
              useful — a toolkit that respects the user's time and data. No dark
              patterns, no paywalls, no nonsense.
            </p>
            <p>
              Today, ModifyPDF offers 8 essential PDF tools with more on the
              way. Everything runs in your browser where possible, and any
              server-side processing deletes your files immediately after
              completion.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition-shadow flex gap-4 items-start"
              >
                <div
                  className={`${item.bg} ${item.color} w-10 h-10 rounded-lg flex items-center justify-center shrink-0`}
                >
                  <Icon size={19} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tools grid */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
          <h2 className="text-base font-semibold text-gray-800 mb-1">
            All Tools
          </h2>
          <p className="text-xs text-gray-400 mb-5">
            8 free PDF tools — more coming soon.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.name}
                  href={tool.path}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl border border-gray-100
                             hover:border-blue-200 hover:bg-blue-50/30 transition-all group text-center"
                >
                  <div
                    className={`${tool.bg} ${tool.color} w-10 h-10 rounded-lg flex items-center justify-center`}
                  >
                    <Icon size={18} />
                  </div>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                    {tool.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-1">
              Have feedback or a suggestion?
            </h3>
            <p className="text-xs text-gray-500">
              We read every message. Help us make ModifyPDF better.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 flex items-center gap-2 bg-blue-600 text-white text-sm
                       font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Contact Us <ArrowRight size={15} />
          </Link>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">
            © 2026 ModifyPDF by Abhishek Nagar.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <a
              href="/privacy-policy"
              className="hover:text-blue-600 transition-colors"
            >
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-blue-600 transition-colors">
              Terms of Service
            </a>
            <a
              href="/contact"
              className="hover:text-blue-600 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}

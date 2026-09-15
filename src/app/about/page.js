// src/app/about/page.js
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
  Stamp,
  Lock,
  Unlock,
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About ModifyPDF — Free PDF Tools for Everyone",
  description:
    "Learn about ModifyPDF's mission to provide free, fast, private PDF tools for everyone. Secure browser-based tools with no sign-up or watermarks.",
  keywords: ["about modifypdf", "free pdf tools", "pdf company"],
  alternates: {
    canonical: "https://www.modifypdf.in/about",
  },
  openGraph: {
    title: "About ModifyPDF — Free PDF Tools for Everyone",
    description:
      "ModifyPDF offers free, fast, private PDF tools. Learn about our mission and team.",
    url: "https://www.modifypdf.in/about",
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "About ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About ModifyPDF — Free PDF Tools",
    description: "Learn about ModifyPDF and our mission to make PDF tools free for everyone.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function About() {
  const tools = [
    {
      name: "Merge PDF",
      path: "/merge-pdf",
      icon: Combine,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      name: "Add Watermark",
      path: "/add-watermark",
      icon: Stamp,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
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
    {
      name: "Lock PDF",
      path: "/lock-pdf",
      icon: Lock,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      name: "Unlock PDF",
      path: "/unlock-pdf",
      icon: Unlock,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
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
      desc: "No accounts, no file storage. Your documents are processed securely and deleted.",
    },
    {
      icon: Globe,
      color: "text-red-600",
      bg: "bg-red-50",
      title: "Accessible to All",
      desc: "100% free with no hidden limits. Works perfectly on desktop, tablet, and mobile browsers.",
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
      <div className="max-w-3xl mx-auto text-left">
        <div className="bg-gradient-to-r from-red-600 to-red-700  p-6 sm:p-10 mb-8 text-white shadow-md">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-4 py-1.5 mb-5">
          Built in India
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            PDF tools that just work.
          </h2>
          <p className="text-red-50 text-base leading-relaxed max-w-xl">
            ModifyPDF was created to give everyone access to powerful PDF tools
            — for free, without sign-ups, without watermarks, and without
            complexity. Just upload, process, and download.
          </p>
        </div>

        <div className="bg-white border border-gray-200 shadow-sm  p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">The Story</h2>
          <div className="text-base text-gray-600 leading-relaxed flex flex-col gap-4">
            <p>
              ModifyPDF started as a personal project by{" "}
              <span className="font-semibold text-gray-900">
                Abhishek Nagar
              </span>
              , frustrated by PDF tools that were slow, required sign-ups, added
              watermarks, or charged for basic operations.
            </p>
            <p>
              The goal was simple: build something fast, private, and genuinely
              useful — a toolkit that respects the user&apos;s time and data. No
              dark patterns, no paywalls, no nonsense.
            </p>
            <p>
              Today, ModifyPDF offers 11 essential PDF tools with more on the
              way. Everything runs smoothly in your browser where possible, and
              any server-side processing deletes your files immediately after
              completion.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-gray-200 shadow-sm  p-6 hover:shadow-md transition-shadow flex gap-4 items-start"
              >
                <div
                  className={`${item.bg} ${item.color} w-12 h-12  flex items-center justify-center shrink-0`}
                >
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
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

        <div className="bg-white border border-gray-200 shadow-sm  p-6 sm:p-8 mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-2">All Tools</h2>
          <p className="text-sm text-gray-500 mb-6">
            11 free PDF tools — more coming soon.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.name}
                  href={tool.path}
                  className="flex flex-col items-center gap-3 p-4  border border-gray-100
                             hover:border-red-300 hover:bg-red-50/50 hover:shadow-sm transition-all group text-center min-h-[100px]"
                >
                  <div
                    className={`${tool.bg} ${tool.color} w-12 h-12  flex items-center justify-center`}
                  >
                    <Icon size={24} />
                  </div>
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-red-600 transition-colors">
                    {tool.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="bg-gray-900  p-6 sm:p-8 mb-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-white mb-2">
              Have feedback or a suggestion?
            </h3>
            <p className="text-sm text-gray-400">
              We read every message. Help us make ModifyPDF better.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 flex items-center justify-center gap-2 bg-red-600 text-white text-base
                       font-bold px-6 py-3  hover:bg-red-500 transition-colors min-h-[48px] w-full sm:w-auto touch-manipulation"
          >
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>

        <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left pb-8">
          <p className="text-sm text-gray-500 font-medium">
            © {new Date().getFullYear()} ModifyPDF by Abhishek Nagar.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-sm text-gray-500 font-medium">
            <Link
              href="/privacy-policy"
              className="hover:text-red-600 transition-colors py-2"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-red-600 transition-colors py-2"
            >
              Terms of Service
            </Link>
            <Link
              href="/contact"
              className="hover:text-red-600 transition-colors py-2"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}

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
      color: "text-nb-coral-deep",
      bg: "bg-nb-coral",
    },
    {
      name: "Add Watermark",
      path: "/add-watermark",
      icon: Stamp,
      color: "text-nb-ink",
      bg: "bg-nb-sky/40",
    },
    {
      name: "Split PDF",
      path: "/split-pdf",
      icon: Scissors,
      color: "text-nb-ink",
      bg: "bg-nb-lilac/40",
    },
    {
      name: "Compress PDF",
      path: "/compress-pdf",
      icon: Archive,
      color: "text-nb-ink",
      bg: "bg-nb-lemon-soft",
    },
    {
      name: "PDF to Word",
      path: "/pdf-to-word",
      icon: FileText,
      color: "text-nb-ink",
      bg: "bg-nb-mint/40",
    },
    {
      name: "Word to PDF",
      path: "/word-to-pdf",
      icon: FileText,
      color: "text-nb-ink",
      bg: "bg-nb-lilac/40",
    },
    {
      name: "JPG to PDF",
      path: "/jpg-to-pdf",
      icon: FileImage,
      color: "text-nb-coral-deep",
      bg: "bg-nb-coral",
    },
    {
      name: "PDF to JPG",
      path: "/pdf-to-jpg",
      icon: FileImage,
      color: "text-nb-ink",
      bg: "bg-nb-lemon-soft",
    },
    {
      name: "Rotate PDF",
      path: "/rotate-pdf",
      icon: RotateCw,
      color: "text-nb-ink",
      bg: "bg-nb-mint/40",
    },
    {
      name: "Lock PDF",
      path: "/lock-pdf",
      icon: Lock,
      color: "text-nb-coral-deep",
      bg: "bg-nb-coral",
    },
    {
      name: "Unlock PDF",
      path: "/unlock-pdf",
      icon: Unlock,
      color: "text-nb-ink",
      bg: "bg-nb-mint/40",
    },
  ];

  const values = [
    {
      icon: Zap,
      color: "text-nb-ink",
      bg: "bg-nb-lemon-soft",
      title: "Fast & Lightweight",
      desc: "Built on Next.js for instant page loads and snappy performance on any device.",
    },
    {
      icon: ShieldCheck,
      color: "text-nb-ink",
      bg: "bg-nb-mint/40",
      title: "Privacy First",
      desc: "No accounts, no file storage. Your documents are processed securely and deleted.",
    },
    {
      icon: Globe,
      color: "text-nb-coral-deep",
      bg: "bg-nb-coral",
      title: "Accessible to All",
      desc: "100% free with no hidden limits. Works perfectly on desktop, tablet, and mobile browsers.",
    },
    {
      icon: Heart,
      color: "text-nb-coral-deep",
      bg: "bg-nb-coral",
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
        <div className="nb-noise relative mb-8 border-[3px] border-nb-ink bg-nb-coral-deep p-6 text-nb-cream shadow-nb sm:p-10">
          <span className="nb-chip nb-chip-cream nb-sticker mb-5">Made in India 🇮🇳</span>
          <h2 className="mb-4 font-display text-2xl leading-tight tracking-tight text-nb-cream sm:text-3xl">
            PDF tools that just work.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-nb-cream/90">
            ModifyPDF was created to give everyone access to powerful PDF tools
            — for free, without sign-ups, without watermarks, and without
            complexity. Just upload, process, and download.
          </p>
        </div>

        <div className="mb-8 border-[3px] border-nb-ink bg-nb-paper p-6 shadow-nb sm:p-8">
          <p className="nb-kicker mb-3">The story</p>
          <h2 className="mb-4 font-display text-2xl tracking-tight text-nb-ink">
            Built by one person, for everyone.
          </h2>
          <div className="text-base text-nb-ink-soft leading-relaxed flex flex-col gap-4">
            <p>
              ModifyPDF started as a personal project by{" "}
              <span className="font-semibold text-nb-ink">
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
                className="flex items-start gap-4 border-[3px] border-nb-ink bg-nb-paper p-6 shadow-nb-xs transition-all hover:-translate-y-1 hover:shadow-nb"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center border-[3px] border-nb-ink text-nb-ink ${item.bg}`}
                >
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="mb-2 font-display text-lg tracking-tight text-nb-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm text-nb-ink-soft leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-10 border-[3px] border-nb-ink bg-nb-paper p-6 shadow-nb sm:p-8">
          <h2 className="mb-2 font-display text-2xl tracking-tight text-nb-ink">
            Every tool, all free
          </h2>
          <p className="text-sm text-nb-ink-soft/75 mb-6">
            11 free PDF tools — more coming soon.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.name}
                  href={tool.path}
                  className="group flex min-h-[110px] flex-col items-center gap-3 border-2 border-nb-ink bg-nb-paper p-4 text-center transition-all hover:-translate-y-1 hover:bg-nb-lemon hover:shadow-nb"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center border-2 border-nb-ink text-nb-ink transition-transform group-hover:-rotate-6 ${tool.bg}`}
                  >
                    <Icon size={24} />
                  </div>
                  <span className="text-sm font-bold text-nb-ink">{tool.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mb-10 flex flex-col items-center justify-between gap-6 border-[3px] border-nb-ink bg-nb-ink p-6 text-center shadow-nb sm:flex-row sm:p-8 sm:text-left">
          <div>
            <h3 className="mb-2 font-display text-xl tracking-tight text-nb-cream">
              Have feedback or a suggestion?
            </h3>
            <p className="text-sm text-nb-cream/70">
              We read every message. Help us make ModifyPDF better.
            </p>
          </div>
          <Link
            href="/contact"
            className="nb-btn nb-btn-yellow w-full shrink-0 touch-manipulation sm:w-auto"
          >
            Contact us <ArrowRight size={17} strokeWidth={3} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t-2 border-dashed border-nb-ink/40 pb-8 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[11px] uppercase tracking-wider text-nb-ink-soft/75">
            © {new Date().getFullYear()} ModifyPDF by Abhishek Nagar.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] font-bold uppercase tracking-wider text-nb-ink-soft/75 sm:gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-nb-coral-deep transition-colors py-2"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-nb-coral-deep transition-colors py-2"
            >
              Terms of Service
            </Link>
            <Link
              href="/contact"
              className="hover:text-nb-coral-deep transition-colors py-2"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}

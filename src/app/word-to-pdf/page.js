// src/app/word-to-pdf/page.js
import Link from "next/link";
import ToolLayout from "@/components/ToolLayout";
import WordToPdfSeoContent from "@/components/seo/WordToPdfSeoContent";
import {
  FileText,
  Clock,
  Bell,
  ArrowRight,
  CheckCircle,
  Zap,
  ShieldCheck,
  Smartphone,
} from "lucide-react";



const upcomingFeatures = [
  {
    icon: Zap,
    title: "Instant Conversion",
    desc: "Convert .doc and .docx files to PDF in seconds with our optimized processing engine.",
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
  },
  {
    icon: CheckCircle,
    title: "Formatting Preserved",
    desc: "Tables, images, fonts, headers, footers, and page layouts are kept exactly as they appear in Word.",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
  {
    icon: ShieldCheck,
    title: "100% Private & Secure",
    desc: "Your documents are processed securely and deleted immediately. We never store or read your files.",
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
  },
  {
    icon: Smartphone,
    title: "Works on Any Device",
    desc: "Convert Word to PDF on desktop, tablet, or mobile — no software installation needed.",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
];

const steps = [
  {
    step: "1",
    title: "Upload Your Word File",
    desc: "Drag and drop your .doc or .docx file, or click to browse from your device.",
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    border: "border-nb-ink",
  },
  {
    step: "2",
    title: "Convert to PDF",
    desc: "Our engine converts your Word document to PDF while preserving all formatting and layout.",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
    border: "border-nb-ink",
  },
  {
    step: "3",
    title: "Download Your PDF",
    desc: "Your converted PDF is ready instantly. Download it and the original file is deleted automatically.",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
    border: "border-nb-ink",
  },
];

const alternativeTools = [
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    desc: "Convert PDF to editable Word document",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
  {
    name: "Merge PDF",
    path: "/merge-pdf",
    desc: "Combine multiple PDFs into one",
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    desc: "Reduce PDF file size",
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    desc: "Convert images to PDF",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
];

export default function WordToPdf() {
  return (
    <>

      <ToolLayout
        title="Word to PDF"
        description="Convert Word documents (.doc, .docx) to PDF format for free."
      >
        <div className="max-w-4xl mx-auto">
          {/* Coming Soon Banner */}
          <div className="nb-noise relative mb-8 border-[3px] border-nb-ink bg-nb-coral-deep p-6 text-center text-nb-cream shadow-nb sm:p-10">
            <div className="nb-chip nb-chip-cream nb-sticker mb-5">
              <Clock size={13} strokeWidth={2.6} aria-hidden="true" />
              Coming soon
            </div>
            <h2 className="mb-4 font-display text-2xl leading-tight tracking-tight text-nb-cream sm:text-3xl">
              Word to PDF converter
            </h2>
            <p className="mx-auto mb-6 max-w-2xl text-base leading-8 text-nb-cream/90 sm:text-lg">
              We are building a fast, free, and secure Word to PDF converter.
              Convert your .doc and .docx files to PDF while preserving
              formatting — no sign-up, no watermarks.
            </p>
            <div className="inline-flex items-center gap-2 border-2 border-nb-cream bg-nb-cream/10 px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-widest text-nb-cream">
              <Bell size={16} />
              Expected launch: very soon
            </div>
          </div>

          {/* How It Will Work */}
          <div className="mb-10">
            <h2 className="mb-6 text-center font-display text-2xl tracking-tight text-nb-ink">
              How it will work
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="border-[3px] border-nb-ink bg-nb-paper p-6 text-center shadow-nb-xs transition-all hover:-translate-y-1 hover:shadow-nb"
                >
                  <div
                    className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center border-[3px] border-nb-ink font-display text-xl text-nb-ink ${item.bg}`}
                  >
                    {item.step}
                  </div>
                  <h3 className="font-bold text-nb-ink text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-nb-ink-soft leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-nb-ink mb-6">
              What to Expect
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {upcomingFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="bg-nb-paper border-2 border-nb-ink p-6 hover:shadow-nb transition-shadow flex gap-4 items-start"
                  >
                    <div
                      className={`${feature.bg} ${feature.color} w-12 h-12 flex items-center justify-center shrink-0`}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-nb-ink text-lg mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-nb-ink-soft leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Alternative Tools */}
          <div className="mb-10">
            <h2 className="text-xl font-bold text-nb-ink mb-2">
              Try Our Other Tools
            </h2>
            <p className="text-sm text-nb-ink-soft/75 mb-5">
              While Word to PDF is being built, check out these available tools:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {alternativeTools.map((tool) => (
                <Link
                  key={tool.path}
                  href={tool.path}
                  className="group flex items-center gap-4 bg-nb-paper border-2 border-nb-ink px-5 py-4 hover:shadow-nb hover:border-nb-ink transition-all min-h-[64px]"
                >
                  <div
                    className={`${tool.bg} ${tool.color} w-12 h-12 flex items-center justify-center shrink-0`}
                  >
                    <FileText size={22} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-nb-ink text-base group-hover:text-nb-coral-deep transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-nb-ink-soft/75 truncate">
                      {tool.desc}
                    </p>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-nb-ink-soft/75 group-hover:text-nb-coral-deep shrink-0 transition-colors"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="border-[3px] border-nb-ink bg-nb-ink p-6 text-center shadow-nb sm:p-8">
            <h3 className="mb-2 font-display text-xl tracking-tight text-nb-cream">
              Want to know when this tool launches?
            </h3>
            <p className="mb-5 text-sm text-nb-cream/70">
              Drop us a message and we&apos;ll let you know.
            </p>
            <Link
              href="/contact"
              className="nb-btn nb-btn-yellow nb-btn-lg touch-manipulation"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </ToolLayout>

      {/* Full-width SEO landing content */}
      <WordToPdfSeoContent />
    </>
  );
}

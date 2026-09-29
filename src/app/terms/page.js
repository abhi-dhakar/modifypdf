// src/app/terms/page.js
import Link from "next/link";
import ToolLayout from "@/components/ToolLayout";
import {
  ScrollText,
  ShieldCheck,
  Ban,
  RefreshCw,
  Scale,
  AlertTriangle,
  Globe,
  Mail,
  CheckCircle,
  FileText,
} from "lucide-react";

export const metadata = {
  title: "Terms of Service — ModifyPDF",
  description:
    "Read the terms and conditions for using ModifyPDF services, tools, and website features. Simple and transparent terms.",
  keywords: ["terms of service", "modifypdf terms"],
  alternates: {
    canonical: "https://www.modifypdf.in/terms",
  },
  openGraph: {
    title: "Terms of Service — ModifyPDF",
    description: "Read the terms and conditions for using ModifyPDF services.",
    url: "https://www.modifypdf.in/terms",
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ModifyPDF Terms of Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service — ModifyPDF",
    description: "Read the terms and conditions for using ModifyPDF services.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const highlights = [
  {
    icon: CheckCircle,
    label: "Free to use",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
  {
    icon: ShieldCheck,
    label: "No data sold",
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
  },
  {
    icon: Ban,
    label: "No misuse",
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
  },
  {
    icon: Globe,
    label: "India governed",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
];

const sections = [
  {
    icon: CheckCircle,
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
    title: "1. Acceptance of Terms",
    content: `By accessing or using ModifyPDF (modifypdf.in), you agree to be bound by these Terms of Service. If you do not agree, please discontinue use of the website immediately.

These terms apply to all users of the site, including visitors and anyone who uploads files for processing.`,
  },
  {
    icon: Globe,
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    title: "2. Description of Service",
    content: `ModifyPDF provides free online PDF tools including merging, splitting, compressing, converting, and rotating PDF files. Additional tools such as Word to PDF and JPG to PDF are also provided.

All tools are provided free of charge. We reserve the right to modify, suspend, or discontinue any tool at any time without prior notice.`,
  },
  {
    icon: FileText,
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
    title: "3. File Uploads & User Content",
    content: `By uploading files to ModifyPDF, you confirm that:

- You own the files or have the legal right to process them
- The files do not contain illegal, harmful, or copyrighted content you are not authorized to use
- You are not uploading malware, viruses, or malicious code

ModifyPDF does not claim ownership of any files you upload. Uploaded files are processed temporarily and deleted automatically after the operation is complete.`,
  },
  {
    icon: Ban,
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    title: "4. Prohibited Uses",
    content: `You agree not to use ModifyPDF to:

- Upload or process illegal, harmful, defamatory, or obscene content
- Violate intellectual property rights of any third party
- Attempt to hack, overload, or disrupt our servers
- Use automated bots or scrapers to access the service
- Circumvent any security measures on the platform
- Engage in any activity that violates applicable Indian law`,
  },
  {
    icon: ShieldCheck,
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
    title: "5. Intellectual Property",
    content: `All content on ModifyPDF — including the logo, design, code, and written content — is the property of ModifyPDF and is protected under applicable copyright and intellectual property laws.

You may not reproduce, distribute, or create derivative works from any part of this website without prior written permission.`,
  },
  {
    icon: AlertTriangle,
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
    title: "6. Disclaimer of Warranties",
    content: `ModifyPDF is provided on an "as is" and "as available" basis without any warranties of any kind, either express or implied.

We do not warrant that:
- The service will be uninterrupted or error-free
- Converted files will always be pixel-perfect
- The service will meet all your specific requirements

Use of the service is entirely at your own risk.`,
  },
  {
    icon: Scale,
    color: "text-nb-ink-soft",
    bg: "bg-nb-cream-deep",
    title: "7. Limitation of Liability",
    content: `To the fullest extent permitted by law, ModifyPDF and its owner shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the service.

This includes but is not limited to data loss, file corruption, or loss of profits. Our total liability shall not exceed INR 0, as this is a free service.`,
  },
  {
    icon: Globe,
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
    title: "8. Third-Party Services",
    content: `ModifyPDF uses third-party services including CloudConvert (file conversion), Google Analytics, Google AdSense, and Vercel (hosting). Use of these services is governed by their respective terms and privacy policies.

We are not responsible for the practices of any third-party services linked to or used by ModifyPDF.`,
  },
  {
    icon: RefreshCw,
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
    title: "9. Changes to Terms",
    content: `We reserve the right to update these Terms of Service at any time. Changes will be reflected by updating the "Last Updated" date at the top of this page.

Continued use of ModifyPDF after any changes constitutes your acceptance of the new terms.`,
  },
  {
    icon: Scale,
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    title: "10. Governing Law",
    content: `These Terms of Service are governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts located in India.`,
  },
  {
    icon: Mail,
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    title: "11. Contact",
    content: `For any questions regarding these Terms of Service, please contact:

Email: modifypdfofficial@gmail.com
Website: https://www.modifypdf.in`,
  },
];

function TermsJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Service - ModifyPDF",
    url: "https://www.modifypdf.in/terms",
    description:
      "Read the terms and conditions for using ModifyPDF services, tools, and website features.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function TermsOfService() {
  return (
    <>
      <TermsJsonLd />

      <ToolLayout
        title="Terms of Service"
        description="Last Updated: March 19, 2024"
      >
        <div className="max-w-4xl mx-auto text-left">
          <div className="mb-8 border-[3px] border-nb-ink bg-nb-coral-deep p-6 text-nb-cream shadow-nb sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-nb-cream bg-nb-lemon text-nb-ink">
                <ScrollText size={22} />
              </div>
              <h2 className="font-display text-xl tracking-tight text-nb-cream">Terms of service</h2>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-nb-cream/90">
              Please read these terms carefully before using ModifyPDF. By using
              our tools, you agree to these terms. We&apos;ve kept them simple
              and straightforward.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="border-[3px] border-nb-ink bg-nb-paper p-4 text-center shadow-nb-xs transition-all hover:-translate-y-1 hover:shadow-nb"
                >
                  <div
                    className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center border-2 border-nb-ink text-nb-ink ${item.bg}`}
                  >
                    <Icon size={22} />
                  </div>
                  <p className="text-sm font-bold leading-snug text-nb-ink">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-4">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <section
                  key={section.title}
                  className="border-[3px] border-nb-ink bg-nb-paper p-5 shadow-nb-xs transition-shadow hover:shadow-nb sm:p-6"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border-2 border-nb-ink text-nb-ink ${section.bg}`}
                    >
                      <Icon size={18} />
                    </div>
                    <h2 className="font-display text-lg leading-snug tracking-tight text-nb-ink">
                      {section.title}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-nb-ink-soft leading-relaxed whitespace-pre-line sm:pl-[52px]">
                    {section.content}
                  </p>
                </section>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t-2 border-dashed border-nb-ink/40 pt-6 sm:flex-row">
            <p className="font-mono text-[11px] uppercase tracking-wider text-nb-ink-soft/75">
              © {new Date().getFullYear()} ModifyPDF. All rights reserved.
            </p>
            <div className="flex items-center gap-5 font-mono text-[11px] font-bold uppercase tracking-wider text-nb-ink-soft/75">
              <Link
                href="/privacy-policy"
                className="hover:text-nb-coral-deep transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="hover:text-nb-coral-deep transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </ToolLayout>
    </>
  );
}

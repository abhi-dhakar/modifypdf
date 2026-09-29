// src/app/privacy-policy/page.js
import Link from "next/link";
import ToolLayout from "@/components/ToolLayout";
import {
  Lock,
  Trash2,
  BarChart2,
  ShieldCheck,
  FileText,
  Users,
  Cookie,
  Server,
  Baby,
  KeyRound,
  RefreshCw,
  CheckCircle,
  Mail,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy — ModifyPDF",
  description:
    "Read how ModifyPDF handles your data, uploaded files, cookies, analytics, and privacy protection. Your privacy matters to us.",
  keywords: ["privacy policy", "modifypdf privacy", "data protection"],
  alternates: {
    canonical: "https://www.modifypdf.in/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy — ModifyPDF",
    description:
      "Read how ModifyPDF handles your data and protects your privacy. No file storage, no accounts.",
    url: "https://www.modifypdf.in/privacy-policy",
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ModifyPDF Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — ModifyPDF",
    description: "Read how ModifyPDF handles your data and protects your privacy.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const highlights = [
  {
    icon: Lock,
    label: "No accounts required",
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
  },
  {
    icon: Trash2,
    label: "Files auto-deleted",
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
  },
  {
    icon: BarChart2,
    label: "Anonymous analytics",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
  {
    icon: ShieldCheck,
    label: "HTTPS encrypted",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
];

const sections = [
  {
    icon: FileText,
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    title: "1. Information We Collect",
    content: `ModifyPDF does not require you to create an account or log in. We do not collect personal information such as your name, email address, or phone number.

When you use our tools, you may upload files (PDF, Word, JPG, etc.) for processing. We do not access, read, or permanently store your files. Files may be temporarily processed by trusted third-party services strictly for the requested operation.

We may automatically collect non-personal technical data such as browser type, device type, and general geographic location through analytics tools. This data is anonymous and used only to improve our service.`,
  },
  {
    icon: Trash2,
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    title: "2. File Uploads & Deletion",
    content: `Files uploaded to ModifyPDF are used solely for the requested operation, such as merging or converting PDFs.

Files are automatically deleted immediately after processing. We do not store, archive, or back up uploaded files.

We strongly recommend not uploading highly sensitive personal documents such as Aadhaar, PAN, banking details, or medical records unless absolutely necessary.`,
  },
  {
    icon: BarChart2,
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
    title: "3. Google AdSense & Advertising",
    content: `We use Google AdSense to display advertisements. Google may use cookies and web beacons to serve ads based on your visits to this and other websites.

You can opt out of personalized ads at:
https://adssettings.google.com

Learn more about Google's privacy practices:
https://policies.google.com/privacy`,
  },
  {
    icon: BarChart2,
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
    title: "4. Google Analytics",
    content: `We use Google Analytics to understand how users interact with our website. It collects anonymous data such as pages visited and session duration. No personally identifiable information is collected.

You can opt out here:
https://tools.google.com/dlpage/gaoptout`,
  },
  {
    icon: Cookie,
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
    title: "5. Cookies",
    content: `We use cookies to improve your experience.

Types of cookies we may use:
• Essential cookies — required for core functionality
• Analytics cookies — anonymous usage insights via Google Analytics
• Advertising cookies — relevant ads via Google AdSense

You can disable cookies in your browser settings. However, disabling cookies may affect some functionality.`,
  },
  {
    icon: Server,
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
    title: "6. Third-Party Services",
    content: `We rely on trusted third-party services to operate ModifyPDF, including:

• Google AdSense — Advertising (Google LLC, USA)
• Google Analytics — Analytics (Google LLC, USA)
• CloudConvert — File conversion (Lunaweb GmbH, Germany)
• Vercel — Website hosting (Vercel Inc., USA)

Each service operates under its own privacy policy.`,
  },
  {
    icon: Users,
    color: "text-nb-ink-soft",
    bg: "bg-nb-cream-deep",
    title: "7. Log Files",
    content: `ModifyPDF follows standard log file practices. Logs may include IP addresses, browser type, ISP, timestamps, referral/exit pages, and pages visited.

This information is not linked to personally identifiable information and is used only for security, abuse prevention, and performance monitoring.`,
  },
  {
    icon: Baby,
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    title: "8. Children's Privacy",
    content: `Our services are not directed at children under the age of 13. We do not knowingly collect personal data from children.

If you believe a child has submitted personal information, please contact us immediately so we can take appropriate action.`,
  },
  {
    icon: ShieldCheck,
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
    title: "9. Data Security",
    content: `All connections to ModifyPDF are secured using HTTPS encryption. We take reasonable measures to protect your data during transit and processing.

However, no method of internet transmission or electronic storage is 100% secure.`,
  },
  {
    icon: KeyRound,
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    title: "10. Your Rights Under Indian Law",
    content: `Under the Digital Personal Data Protection Act, 2023 (DPDPA), you may have rights to access, correct, or request deletion of your personal data.

Since ModifyPDF does not intentionally store personal data, these rights are generally respected by design. For any data-related concern, please contact us using the email below.`,
  },
  {
    icon: RefreshCw,
    color: "text-nb-ink-soft",
    bg: "bg-nb-cream-deep",
    title: "11. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. When we do, the "Last Updated" date will be revised.

Continued use of ModifyPDF after changes means you accept the updated Privacy Policy.`,
  },
  {
    icon: CheckCircle,
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
    title: "12. Consent",
    content: `By using ModifyPDF, you acknowledge that you have read, understood, and agreed to this Privacy Policy.`,
  },
  {
    icon: Mail,
    color: "text-nb-coral-deep",
    bg: "bg-nb-coral",
    title: "13. Contact Us",
    content: `If you have any questions or concerns about this Privacy Policy, please contact us:

Email: modifypdfofficial@gmail.com
Website: https://www.modifypdf.in`,
  },
];

function PrivacyPolicyJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy - ModifyPDF",
    url: "https://www.modifypdf.in/privacy-policy",
    description:
      "Read how ModifyPDF handles your data, uploaded files, cookies, analytics, and privacy protection.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function PrivacyPolicy() {
  return (
    <>
      <PrivacyPolicyJsonLd />

      <ToolLayout
        title="Privacy Policy"
        description="Last Updated: March 19, 2024"
      >
        <div className="max-w-4xl mx-auto text-left">
          <div className="mb-8 border-[3px] border-nb-ink bg-nb-coral-deep p-6 text-nb-cream shadow-nb sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-nb-cream bg-nb-lemon text-nb-ink">
                <ShieldCheck size={22} />
              </div>
              <h2 className="font-display text-xl tracking-tight text-nb-cream">Your privacy matters</h2>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-nb-cream/90">
              ModifyPDF is built with a privacy-first approach. We do not store
              your files, do not require accounts, and never sell your data to
              anyone.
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
                href="/terms"
                className="hover:text-nb-coral-deep transition-colors"
              >
                Terms of Service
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

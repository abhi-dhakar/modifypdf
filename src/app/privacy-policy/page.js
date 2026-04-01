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
export const viewport = {
  themeColor: "#0891b2", // cyan
};
export const metadata = {
  title: "Privacy Policy - ModifyPDF",
  description:
    "Read how ModifyPDF handles your data, uploaded files, cookies, analytics, and privacy protection.",
  alternates: {
    canonical: "https://www.modifypdf.in/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy - ModifyPDF",
    description:
      "Read how ModifyPDF handles your data and protects your privacy.",
    url: "https://www.modifypdf.in/privacy-policy",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ModifyPDF Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy - ModifyPDF",
    description:
      "Read how ModifyPDF handles your data and protects your privacy.",
    images: ["/og-image.jpg"],
  },
};

const highlights = [
  {
    icon: Lock,
    label: "No accounts required",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Trash2,
    label: "Files auto-deleted",
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: BarChart2,
    label: "Anonymous analytics",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: ShieldCheck,
    label: "HTTPS encrypted",
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

const sections = [
  {
    icon: FileText,
    color: "text-blue-600",
    bg: "bg-blue-50",
    title: "1. Information We Collect",
    content: `ModifyPDF does not require you to create an account or log in. We do not collect personal information such as your name, email address, or phone number.

When you use our tools, you may upload files (PDF, Word, JPG, etc.) for processing. We do not access, read, or permanently store your files. Files may be temporarily processed by trusted third-party services strictly for the requested operation.

We may automatically collect non-personal technical data such as browser type, device type, and general geographic location through analytics tools. This data is anonymous and used only to improve our service.`,
  },
  {
    icon: Trash2,
    color: "text-red-500",
    bg: "bg-red-50",
    title: "2. File Uploads & Deletion",
    content: `Files uploaded to ModifyPDF are used solely for the requested operation, such as merging or converting PDFs.

Files are automatically deleted immediately after processing. We do not store, archive, or back up uploaded files.

We strongly recommend not uploading highly sensitive personal documents such as Aadhaar, PAN, banking details, or medical records unless absolutely necessary.`,
  },
  {
    icon: BarChart2,
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    title: "3. Google AdSense & Advertising",
    content: `We use Google AdSense to display advertisements. Google may use cookies and web beacons to serve ads based on your visits to this and other websites.

You can opt out of personalized ads at:
https://adssettings.google.com

Learn more about Google's privacy practices:
https://policies.google.com/privacy`,
  },
  {
    icon: BarChart2,
    color: "text-purple-600",
    bg: "bg-purple-50",
    title: "4. Google Analytics",
    content: `We use Google Analytics to understand how users interact with our website. It collects anonymous data such as pages visited and session duration. No personally identifiable information is collected.

You can opt out here:
https://tools.google.com/dlpage/gaoptout`,
  },
  {
    icon: Cookie,
    color: "text-orange-500",
    bg: "bg-orange-50",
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
    color: "text-indigo-600",
    bg: "bg-indigo-50",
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
    color: "text-slate-600",
    bg: "bg-slate-100",
    title: "7. Log Files",
    content: `ModifyPDF follows standard log file practices. Logs may include IP addresses, browser type, ISP, timestamps, referral/exit pages, and pages visited.

This information is not linked to personally identifiable information and is used only for security, abuse prevention, and performance monitoring.`,
  },
  {
    icon: Baby,
    color: "text-pink-500",
    bg: "bg-pink-50",
    title: "8. Children's Privacy",
    content: `Our services are not directed at children under the age of 13. We do not knowingly collect personal data from children.

If you believe a child has submitted personal information, please contact us immediately so we can take appropriate action.`,
  },
  {
    icon: ShieldCheck,
    color: "text-green-600",
    bg: "bg-green-50",
    title: "9. Data Security",
    content: `All connections to ModifyPDF are secured using HTTPS encryption. We take reasonable measures to protect your data during transit and processing.

However, no method of internet transmission or electronic storage is 100% secure.`,
  },
  {
    icon: KeyRound,
    color: "text-blue-700",
    bg: "bg-blue-50",
    title: "10. Your Rights Under Indian Law",
    content: `Under the Digital Personal Data Protection Act, 2023 (DPDPA), you may have rights to access, correct, or request deletion of your personal data.

Since ModifyPDF does not intentionally store personal data, these rights are generally respected by design. For any data-related concern, please contact us using the email below.`,
  },
  {
    icon: RefreshCw,
    color: "text-gray-600",
    bg: "bg-gray-100",
    title: "11. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. When we do, the "Last Updated" date will be revised.

Continued use of ModifyPDF after changes means you accept the updated Privacy Policy.`,
  },
  {
    icon: CheckCircle,
    color: "text-teal-600",
    bg: "bg-teal-50",
    title: "12. Consent",
    content: `By using ModifyPDF, you acknowledge that you have read, understood, and agreed to this Privacy Policy.`,
  },
  {
    icon: Mail,
    color: "text-blue-600",
    bg: "bg-blue-50",
    title: "13. Contact Us",
    content: `If you have any questions or concerns about this Privacy Policy, please contact us:

Email: abhidhakar001@gmail.com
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
        description="Last Updated: March 19, 2026"
      >
        <div className="max-w-4xl mx-auto text-left">
          {/* Intro banner */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 sm:p-8 mb-8 text-white shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <ShieldCheck size={22} />
              </div>
              <h2 className="text-xl font-bold">Your Privacy Matters</h2>
            </div>
            <p className="text-base text-blue-100 leading-relaxed max-w-2xl">
              ModifyPDF is built with a privacy-first approach. We do not store
              your files, do not require accounts, and never sell your data to
              anyone.
            </p>
          </div>

          {/* Highlight badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-white border border-gray-200 rounded-2xl p-4 text-center hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3`}
                  >
                    <Icon size={22} />
                  </div>
                  <p className="text-sm text-gray-700 font-semibold leading-snug">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Sections */}
          <div className="flex flex-col gap-4">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <section
                  key={section.title}
                  className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className={`${section.bg} ${section.color} w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5`}
                    >
                      <Icon size={18} />
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 leading-snug">
                      {section.title}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed whitespace-pre-line sm:pl-[52px]">
                    {section.content}
                  </p>
                </section>
              );
            })}
          </div>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} ModifyPDF. All rights reserved.
            </p>
            <div className="flex items-center gap-5 text-sm text-gray-500">
              <Link
                href="/terms"
                className="hover:text-blue-600 transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/contact"
                className="hover:text-blue-600 transition-colors"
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

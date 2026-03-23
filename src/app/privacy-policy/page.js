// src/app/privacy-policy/page.js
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
  title: "Privacy Policy - ModifyPDF",
  description: "Read how ModifyPDF handles your data and ensures your privacy.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicy() {
  const highlights = [
    {
      emoji: <Lock size={20} />,
      label: "No accounts required",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      emoji: <Trash2 size={20} />,
      label: "Files auto-deleted",
      color: "text-red-500",
      bg: "bg-red-50",
    },
    {
      emoji: <BarChart2 size={20} />,
      label: "Anonymous analytics",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      emoji: <ShieldCheck size={20} />,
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

When you use our tools, you may upload files (PDF, Word, JPG, etc.) for processing. We do not access, read, or store your files. Files may be temporarily processed by trusted third-party services (such as CloudConvert) strictly for the requested operation.

We may automatically collect non-personal technical data such as browser type, device type, and general geographic location through analytics tools. This is anonymous and used only to improve our service.`,
    },
    {
      icon: Trash2,
      color: "text-red-500",
      bg: "bg-red-50",
      title: "2. File Uploads & Deletion",
      content: `Files uploaded to ModifyPDF are used solely for the requested operation (e.g., merging or converting PDFs).

Files are automatically deleted immediately after processing. We do not store, archive, or back up any uploaded files.

We strongly recommend not uploading sensitive personal documents such as Aadhaar, PAN, banking details, or medical records.`,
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
      content: `We use cookies to enhance your experience:

- Essential cookies — required for core functionality
- Analytics cookies — anonymous usage insights via Google Analytics
- Advertising cookies — relevant ads via Google AdSense

You can disable cookies in your browser settings. Note that disabling cookies may affect some functionality.`,
    },
    {
      icon: Server,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      title: "6. Third-Party Services",
      content: `We rely on trusted third-party services to operate ModifyPDF:

- Google AdSense — Advertising (Google LLC, USA)
- Google Analytics — Analytics (Google LLC, USA)
- CloudConvert — File conversion (Lunaweb GmbH, Germany)
- Vercel — Website hosting (Vercel Inc., USA)

Each service operates under its own privacy policy.`,
    },
    {
      icon: Users,
      color: "text-slate-600",
      bg: "bg-slate-100",
      title: "7. Log Files",
      content: `ModifyPDF follows standard log file practices. Logs may include IP addresses, browser type, ISP, timestamps, and pages visited. This data is not linked to any personally identifiable information and is used solely for security and performance monitoring.`,
    },
    {
      icon: Baby,
      color: "text-pink-500",
      bg: "bg-pink-50",
      title: "8. Children's Privacy",
      content: `Our services are not directed at children under the age of 13. We do not knowingly collect personal data from children. If you believe a child has submitted personal information, please contact us immediately.`,
    },
    {
      icon: ShieldCheck,
      color: "text-green-600",
      bg: "bg-green-50",
      title: "9. Data Security",
      content: `All connections to ModifyPDF are secured using HTTPS encryption. We take reasonable measures to protect your data during transit and processing. However, no method of internet transmission is 100% secure.`,
    },
    {
      icon: KeyRound,
      color: "text-blue-700",
      bg: "bg-blue-50",
      title: "10. Your Rights Under Indian Law",
      content: `Under the Digital Personal Data Protection Act, 2023 (DPDPA), you have rights to access, correct, or request deletion of your personal data.

Since ModifyPDF does not store personal data, these rights are inherently respected. For any data-related queries, contact us at the email below.`,
    },
    {
      icon: RefreshCw,
      color: "text-gray-600",
      bg: "bg-gray-100",
      title: "11. Changes to This Policy",
      content: `We may update this Privacy Policy periodically. When changes are made, the "Last Updated" date will be revised. Continued use of ModifyPDF after updates constitutes acceptance of the revised policy.`,
    },
    {
      icon: CheckCircle,
      color: "text-teal-600",
      bg: "bg-teal-50",
      title: "12. Consent",
      content: `By using ModifyPDF, you acknowledge that you have read and agree to this Privacy Policy.`,
    },
    {
      icon: Mail,
      color: "text-blue-600",
      bg: "bg-blue-50",
      title: "13. Contact Us",
      content: `If you have any questions or concerns about this Privacy Policy, please reach out:

Email: support@modifypdf.in
Website: https://modifypdf.in`,
    },
  ];

  return (
    <ToolLayout
      title="Privacy Policy"
      description="Last Updated: March 19, 2026"
    >
      <div className="max-w-3xl">
        {/* Intro banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <ShieldCheck size={24} />
            <h2 className="text-lg font-semibold">Your Privacy Matters</h2>
          </div>
          <p className="text-sm text-blue-100 leading-relaxed">
            ModifyPDF is built with a privacy-first approach. We do not store
            your files, do not require accounts, and never sell your data to
            anyone.
          </p>
        </div>

        {/* Highlight badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-sm transition-shadow"
            >
              <div
                className={`${item.bg} ${item.color} w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2`}
              >
                {item.emoji}
              </div>
              <p className="text-xs text-gray-600 font-medium">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Sections */}
        <div className="flex flex-col gap-4">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.title}
                className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`${section.bg} ${section.color} w-9 h-9 rounded-lg flex items-center justify-center shrink-0`}
                  >
                    <Icon size={17} />
                  </div>
                  <h2 className="text-base font-semibold text-gray-800">
                    {section.title}
                  </h2>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed whitespace-pre-line pl-12">
                  {section.content}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">
            © 2026 ModifyPDF. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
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

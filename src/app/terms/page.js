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
    "Terms of Service for ModifyPDF. Understand your rights and responsibilities when using our PDF tools.",
};

export default function TermsOfService() {
  const highlights = [
    {
      icon: CheckCircle,
      label: "Free to use",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: ShieldCheck,
      label: "No data sold",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    { icon: Ban, label: "No misuse", color: "text-red-500", bg: "bg-red-50" },
    {
      icon: Globe,
      label: "India governed",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
  ];

  const sections = [
    {
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
      title: "1. Acceptance of Terms",
      content: `By accessing or using ModifyPDF (modifypdf.in), you agree to be bound by these Terms of Service. If you do not agree, please discontinue use of the website immediately.

These terms apply to all users of the site, including visitors and anyone who uploads files for processing.`,
    },
    {
      icon: Globe,
      color: "text-blue-600",
      bg: "bg-blue-50",
      title: "2. Description of Service",
      content: `ModifyPDF provides free online PDF tools including merging, splitting, compressing, converting, and rotating PDF files. Additional tools such as Word to PDF and JPG to PDF are also provided.

All tools are provided free of charge. We reserve the right to modify, suspend, or discontinue any tool at any time without prior notice.`,
    },
    {
      icon: FileText,
      color: "text-purple-600",
      bg: "bg-purple-50",
      title: "3. File Uploads & User Content",
      content: `By uploading files to ModifyPDF, you confirm that:

- You own the files or have the legal right to process them
- The files do not contain illegal, harmful, or copyrighted content you are not authorized to use
- You are not uploading malware, viruses, or malicious code

ModifyPDF does not claim ownership of any files you upload. Uploaded files are processed temporarily and deleted automatically after the operation is complete.`,
    },
    {
      icon: Ban,
      color: "text-red-500",
      bg: "bg-red-50",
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
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      title: "5. Intellectual Property",
      content: `All content on ModifyPDF — including the logo, design, code, and written content — is the property of ModifyPDF and is protected under applicable copyright and intellectual property laws.

You may not reproduce, distribute, or create derivative works from any part of this website without prior written permission.`,
    },
    {
      icon: AlertTriangle,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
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
      color: "text-slate-600",
      bg: "bg-slate-100",
      title: "7. Limitation of Liability",
      content: `To the fullest extent permitted by law, ModifyPDF and its owner shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the service.

This includes but is not limited to data loss, file corruption, or loss of profits. Our total liability shall not exceed INR 0, as this is a free service.`,
    },
    {
      icon: Globe,
      color: "text-teal-600",
      bg: "bg-teal-50",
      title: "8. Third-Party Services",
      content: `ModifyPDF uses third-party services including CloudConvert (file conversion), Google Analytics, Google AdSense, and Vercel (hosting). Use of these services is governed by their respective terms and privacy policies.

We are not responsible for the practices of any third-party services linked to or used by ModifyPDF.`,
    },
    {
      icon: RefreshCw,
      color: "text-orange-500",
      bg: "bg-orange-50",
      title: "9. Changes to Terms",
      content: `We reserve the right to update these Terms of Service at any time. Changes will be reflected by updating the "Last Updated" date at the top of this page.

Continued use of ModifyPDF after any changes constitutes your acceptance of the new terms.`,
    },
    {
      icon: Scale,
      color: "text-blue-700",
      bg: "bg-blue-50",
      title: "10. Governing Law",
      content: `These Terms of Service are governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts located in India.`,
    },
    {
      icon: Mail,
      color: "text-blue-600",
      bg: "bg-blue-50",
      title: "11. Contact",
      content: `For any questions regarding these Terms of Service, please contact:

Email: support@modifypdf.in
Website: https://modifypdf.in`,
    },
  ];

  return (
    <ToolLayout
      title="Terms of Service"
      description="Last Updated: March 19, 2026"
    >
      <div className="max-w-3xl">
        {/* Intro banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <ScrollText size={24} />
            <h2 className="text-lg font-semibold">Terms of Service</h2>
          </div>
          <p className="text-sm text-blue-100 leading-relaxed">
            Please read these terms carefully before using ModifyPDF. By using
            our tools, you agree to these terms. We've kept them simple and
            straightforward.
          </p>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-sm transition-shadow"
              >
                <div
                  className={`${item.bg} ${item.color} w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2`}
                >
                  <Icon size={18} />
                </div>
                <p className="text-xs text-gray-600 font-medium">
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
            <a
              href="/privacy-policy"
              className="hover:text-blue-600 transition-colors"
            >
              Privacy Policy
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

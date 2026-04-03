// src/components/Footer.jsx
import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  "Popular Tools": [
    { name: "Merge PDF", href: "/merge-pdf" },
    { name: "Compress PDF", href: "/compress-pdf" },
    { name: "Split PDF", href: "/split-pdf" },
    { name: "PDF to Word", href: "/pdf-to-word" },
  ],
  Convert: [
    { name: "JPG to PDF", href: "/jpg-to-pdf" },
    { name: "PDF to JPG", href: "/pdf-to-jpg" },
    { name: "Word to PDF", href: "/word-to-pdf" },
  ],
  "More Tools": [
    { name: "Rotate PDF", href: "/rotate-pdf" },
    { name: "Add Watermark", href: "/add-watermark" },
    { name: "Lock PDF", href: "/lock-pdf" },
    { name: "Unlock PDF", href: "/unlock-pdf" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Blog", href: "/blog" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-10">
        {/* 🔥 Mobile Accordion (Better UX) */}
        <div className="sm:hidden space-y-4 mb-10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <details
              key={category}
              className="group border border-gray-200 rounded-xl px-4 py-3"
            >
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="font-semibold text-gray-900 text-sm">
                  {category}
                </span>
                <span className="text-gray-400 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>

              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block text-sm text-gray-600 hover:text-blue-600 py-1"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        {/* 💻 Desktop Grid */}
        <div className="hidden sm:grid sm:grid-cols-4 gap-8 mb-10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-gray-900 text-sm mb-3">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 🔥 Bottom bar (Improved mobile layout) */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col items-center text-center gap-4 sm:flex-row sm:justify-between sm:text-left">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <Image src="/logo.png" alt="ModifyPDF Logo" width={24} height={24}
                />
              <span className="font-bold text-gray-900">ModifyPDF</span>
            </div>

            {/* Copyright */}
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} ModifyPDF. All rights reserved.
            </p>

            {/* Country note */}
            <p className="text-xs text-gray-400">Made with ❤️ in India 🇮🇳</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

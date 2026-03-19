// src/components/Sidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Combine,
  Scissors,
  Archive,
  FileText,
  FileImage,
  RotateCw,
  Menu,
  X,
  BookOpen,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const tools = [
    { name: "Merge PDF", path: "/merge-pdf", icon: Combine },
    { name: "Split PDF", path: "/split-pdf", icon: Scissors },
    { name: "Compress PDF", path: "/compress-pdf", icon: Archive },
    { name: "PDF to Word", path: "/pdf-to-word", icon: FileText },
    { name: "Word to PDF", path: "/word-to-pdf", icon: FileText },
    { name: "JPG to PDF", path: "/jpg-to-pdf", icon: FileImage },
    { name: "PDF to JPG", path: "/pdf-to-jpg", icon: FileImage },
    { name: "Rotate PDF", path: "/rotate-pdf", icon: RotateCw },
    { name: "Blog", path: "/blog", icon: BookOpen },
  ];

  const SidebarContent = ({ onClose }) => (
    <div className="flex flex-col h-full">
      {/* ── Fixed Header (Logo) — clicks go to homepage ── */}
      <div
        className="shrink-0 px-6 pt-6 pb-5 border-b border-white/10
                      flex items-center justify-between"
      >
        <Link href="/" className="group">
          <h1
            className="text-2xl font-bold bg-gradient-to-r from-blue-400
                         to-indigo-500 text-transparent bg-clip-text
                         group-hover:opacity-80 transition-opacity"
          >
            ModifyPDF
          </h1>
          <p className="text-xs text-gray-400 mt-1">Powerful PDF Tools</p>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-1 touch-manipulation"
          >
            <X size={22} />
          </button>
        )}
      </div>

      {/* ── Scrollable Nav + Footer (no scrollbar) ── */}
      <div
        className="flex-1 overflow-y-auto px-4 py-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <style>{`
          .sidebar-scroll::-webkit-scrollbar { display: none; }
        `}</style>

        <nav className="flex flex-col gap-1.5 sidebar-scroll">
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            const isActive = pathname === tool.path;
            return (
              <Link
                key={i}
                href={tool.path}
                className={`group flex items-center gap-3 px-4 py-3 rounded-xl
                            transition-all duration-200
                            ${
                              isActive
                                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                                : "text-gray-300 hover:bg-white/5 hover:text-white"
                            }`}
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg
                                 ${
                                   isActive
                                     ? "bg-white/20"
                                     : "bg-white/5 group-hover:bg-white/10"
                                 }`}
                >
                  <Icon size={18} />
                </div>
                <span className="text-sm font-medium">{tool.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-2">
          <Link
            href="/about"
            className={`text-xs transition-colors ${pathname === "/about" ? "text-blue-400" : "text-gray-500 hover:text-gray-300"}`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`text-xs transition-colors ${pathname === "/contact" ? "text-blue-400" : "text-gray-500 hover:text-gray-300"}`}
          >
            Contact
          </Link>
          <Link
            href="/privacy-policy"
            className={`text-xs transition-colors ${pathname === "/privacy-policy" ? "text-blue-400" : "text-gray-500 hover:text-gray-300"}`}
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className={`text-xs transition-colors ${pathname === "/terms" ? "text-blue-400" : "text-gray-500 hover:text-gray-300"}`}
          >
            Terms of Service
          </Link>
          <p className="text-xs text-gray-600 mt-1">© 2026 ModifyPDF</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Desktop Sidebar ── */}
      <aside
        className="hidden lg:block w-64 h-screen fixed left-0 top-0
                        bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950
                        border-r border-white/10"
      >
        <SidebarContent />
      </aside>

      {/* ── Mobile Top Bar ── */}
      <header
        className="lg:hidden fixed top-0 left-0 right-0 z-40
                         bg-gradient-to-r from-slate-950 to-slate-900
                         border-b border-white/10 px-4 py-3
                         flex items-center justify-between"
      >
        {/* Logo in mobile top bar also links to homepage */}
        <Link href="/">
          <h1
            className="text-xl font-bold bg-gradient-to-r from-blue-400
                         to-indigo-500 text-transparent bg-clip-text"
          >
            ModifyPDF
          </h1>
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="text-gray-300 hover:text-white transition-colors p-1 touch-manipulation"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </header>

      {/* ── Mobile Backdrop ── */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Mobile Drawer ── */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-full w-72 z-50
                         bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950
                         border-r border-white/10
                         transition-transform duration-300 ease-in-out
                         ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <SidebarContent onClose={() => setMobileOpen(false)} />
      </aside>
    </>
  );
}

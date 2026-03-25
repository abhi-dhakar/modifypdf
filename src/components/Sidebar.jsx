// src/components/Sidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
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
  ChevronRight,
  Info,
  Mail,
  Shield,
  FileCheck,
  ArrowRight,
  Stamp,
} from "lucide-react";
import Image from "next/image";

const tools = [
  { name: "Merge PDF", path: "/merge-pdf", icon: Combine, color: "blue" },
  { name: "Add Watermark", path: "/add-watermark", icon: Stamp, color: "cyan" },
  { name: "Split PDF", path: "/split-pdf", icon: Scissors, color: "violet" },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    icon: Archive,
    color: "amber",
  },
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    icon: FileText,
    color: "indigo",
  },
  { name: "Word to PDF", path: "/word-to-pdf", icon: FileText, color: "sky" },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    icon: FileImage,
    color: "emerald",
  },
  { name: "PDF to JPG", path: "/pdf-to-jpg", icon: FileImage, color: "rose" },
  { name: "Rotate PDF", path: "/rotate-pdf", icon: RotateCw, color: "orange" },
];

const footerLinks = [
  { name: "About", path: "/about", icon: Info },
  { name: "Contact", path: "/contact", icon: Mail },
  { name: "Privacy Policy", path: "/privacy-policy", icon: Shield },
  { name: "Terms of Service", path: "/terms", icon: FileCheck },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef(null);

  const close = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") close();
    };
    if (mobileOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileOpen, close]);

  return (
    <>
      {/* ━━ Desktop Sidebar ━━ */}
      <aside
        className="hidden md:flex md:flex-col w-[260px] h-screen fixed left-0 top-0
                   bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950
                   border-r border-white/[0.08]"
      >
        {/* Decreased pt-8 to pt-5, and pb-6 to pb-4 to tighten the space */}
        <div className="shrink-0 flex items-center justify-center pt-5 pb-4 border-b border-white/[0.06] mb-3 mx-4">
          <Link href="/" className="group flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Logo"
              width={32}
              height={32}
              className="w-8 h-8 object-contain drop-shadow-md"
            />
            <div className="flex flex-col justify-center">
              <h1 className="text-xl leading-none font-bold bg-gradient-to-r from-blue-400 to-indigo-400 text-transparent bg-clip-text group-hover:opacity-80 transition-opacity tracking-tight">
                ModifyPDF
              </h1>
              <p className="text-[10px] text-gray-500 mt-1 font-medium uppercase tracking-wide">
                Free PDF Tools
              </p>
            </div>
          </Link>
        </div>

        <nav
          className="flex-1 overflow-y-auto px-3 pb-3"
          style={{ scrollbarWidth: "none" }}
        >
          <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
            Tools
          </p>
          <div className="space-y-0.5">
            {tools.map((tool) => {
              const Icon = tool.icon;
              const isActive = pathname === tool.path;
              return (
                <Link
                  key={tool.path}
                  href={tool.path}
                  className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl
                              transition-all duration-150
                              ${
                                isActive
                                  ? "bg-white/[0.1] text-white"
                                  : "text-gray-400 hover:bg-white/[0.05] hover:text-gray-200"
                              }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                                ${isActive ? "bg-blue-600" : "bg-white/[0.06] group-hover:bg-white/[0.08]"}`}
                  >
                    <Icon size={16} className={isActive ? "text-white" : ""} />
                  </div>
                  <span className="text-[13px] font-medium">{tool.name}</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-white/[0.06]">
            <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
              Resources
            </p>
            <Link
              href="/blog"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150
                          ${
                            pathname.startsWith("/blog")
                              ? "bg-white/[0.1] text-white"
                              : "text-gray-400 hover:bg-white/[0.05] hover:text-gray-200"
                          }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                            ${pathname.startsWith("/blog") ? "bg-blue-600" : "bg-white/[0.06]"}`}
              >
                <BookOpen size={16} />
              </div>
              <span className="text-[13px] font-medium">Blog</span>
            </Link>
          </div>
        </nav>

        <div className="shrink-0 px-5 py-4 border-t border-white/[0.06]">
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {footerLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-[11px] transition-colors
                            ${pathname === link.path ? "text-blue-400" : "text-gray-600 hover:text-gray-400"}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <p className="text-[10px] text-gray-700 mt-2">© 2026 ModifyPDF</p>
        </div>
      </aside>

      {/* ━━ Mobile Header ━━ */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-40 bg-slate-500 border-b border-white/20 safe-top">
        <div className="flex items-center justify-between px-3 h-[56px]">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMobileOpen(true)}
              className="w-10 h-10 flex items-center justify-center rounded-xl
                         text-gray-300 active:bg-white/10 transition-colors
                         touch-manipulation"
              aria-label="Open menu"
            >
              <Menu size={24} strokeWidth={2.5} />
            </button>

            <Link
              href="/"
              className="flex items-center gap-2 active:opacity-70 transition-opacity ml-1"
            >
              <Image
                src="/logo.png"
                alt="Logo"
                width={28}
                height={28}
                className="w-7 h-7 object-contain"
              />
              <span className="text-[17px] font-extrabold text-white tracking-tight">
                ModifyPDF
              </span>
            </Link>
          </div>

          <Link
            href="/merge-pdf"
            className="flex items-center gap-1 bg-white/10 hover:bg-white/20 active:bg-white/20 
                       border border-white/10 text-white px-3.5 py-1.5 rounded-full shadow-sm 
                       transition-colors touch-manipulation"
          >
            <span className="text-[12px] font-bold tracking-wide">Merge</span>
            <ArrowRight size={14} strokeWidth={2.5} />
          </Link>
        </div>
      </header>

      {/* ━━ Mobile Overlay (DARK THEME) ━━ */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-all duration-300
                    ${mobileOpen ? "visible" : "invisible pointer-events-none"}`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300
                      ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={close}
        />

        <aside
          ref={drawerRef}
          className={`absolute top-0 left-0 h-full w-[280px] max-w-[85vw]
                      bg-slate-950 border-r border-white/10 shadow-2xl
                      transition-transform duration-300 ease-out
                      ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                      flex flex-col safe-top`}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Drawer Header */}
          <div className="shrink-0 flex items-center justify-between px-5 h-[56px] border-b border-white/10">
            <Link href="/" onClick={close} className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Logo"
                width={28}
                height={28}
                className="w-7 h-7 object-contain"
              />
              <span className="text-base font-bold text-white">ModifyPDF</span>
            </Link>
            <button
              onClick={close}
              className="w-9 h-9 flex items-center justify-center rounded-xl
                         text-gray-400 active:bg-white/10 transition-colors
                         touch-manipulation -mr-2"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          {/* Drawer Nav */}
          <nav
            className="flex-1 overflow-y-auto overscroll-contain py-3 px-3"
            style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}
          >
            <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-3 mb-1.5">
              Tools
            </p>
            <div className="space-y-0.5">
              {tools.map((tool) => {
                const Icon = tool.icon;
                const isActive = pathname === tool.path;
                return (
                  <Link
                    key={tool.path}
                    href={tool.path}
                    onClick={close}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl
                                transition-colors touch-manipulation
                                ${
                                  isActive
                                    ? "bg-white/10 text-white"
                                    : "text-gray-300 active:bg-white/5"
                                }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0
                                  ${isActive ? "bg-blue-600 text-white" : "bg-white/5 text-gray-400"}`}
                    >
                      <Icon size={18} />
                    </div>
                    <span
                      className={`text-[14px] flex-1 ${isActive ? "font-semibold" : "font-medium"}`}
                    >
                      {tool.name}
                    </span>
                    {isActive ? (
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    ) : (
                      <ChevronRight size={16} className="text-gray-600" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Blog */}
            <div className="mt-3 pt-3 border-t border-white/10">
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-3 mb-1.5">
                Resources
              </p>
              <Link
                href="/blog"
                onClick={close}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl
                            transition-colors touch-manipulation
                            ${
                              pathname.startsWith("/blog")
                                ? "bg-white/10 text-white"
                                : "text-gray-300 active:bg-white/5"
                            }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0
                              ${pathname.startsWith("/blog") ? "bg-blue-600 text-white" : "bg-white/5 text-gray-400"}`}
                >
                  <BookOpen size={18} />
                </div>
                <span
                  className={`text-[14px] flex-1 ${pathname.startsWith("/blog") ? "font-semibold" : "font-medium"}`}
                >
                  Blog
                </span>
                <ChevronRight size={16} className="text-gray-600" />
              </Link>
            </div>
          </nav>

          {/* Drawer Footer */}
          <div className="shrink-0 border-t border-white/10 px-4 py-4 safe-bottom">
            <div className="grid grid-cols-2 gap-1">
              {footerLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={close}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg
                                text-[12px] transition-colors touch-manipulation
                                ${
                                  pathname === link.path
                                    ? "text-blue-400 bg-blue-500/10 font-medium"
                                    : "text-gray-400 active:bg-white/5"
                                }`}
                  >
                    <Icon size={13} />
                    {link.name}
                  </Link>
                );
              })}
            </div>
            <p className="text-[10px] text-gray-600 text-center mt-4">
              © 2026 ModifyPDF
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

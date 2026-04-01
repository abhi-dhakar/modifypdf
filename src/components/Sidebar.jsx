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
  Info,
  Mail,
  Shield,
  FileCheck,
  ArrowRight,
  Stamp,
  ChevronLeft,
  ChevronRight,
  Lock,
  Unlock,
} from "lucide-react";
import Image from "next/image";

const tools = [
  { name: "Merge PDF", path: "/merge-pdf", icon: Combine },
  { name: "Add Watermark", path: "/add-watermark", icon: Stamp },
  { name: "Split PDF", path: "/split-pdf", icon: Scissors },
  { name: "Compress PDF", path: "/compress-pdf", icon: Archive },
  { name: "PDF to Word", path: "/pdf-to-word", icon: FileText },
  { name: "Word to PDF", path: "/word-to-pdf", icon: FileText },
  { name: "JPG to PDF", path: "/jpg-to-pdf", icon: FileImage },
  { name: "PDF to JPG", path: "/pdf-to-jpg", icon: FileImage },
  { name: "Rotate PDF", path: "/rotate-pdf", icon: RotateCw },
  { name: "Lock PDF", path: "/lock-pdf", icon: Lock },
  { name: "Unlock PDF", path: "/unlock-pdf", icon: Unlock },
];

const footerLinks = [
  { name: "About", path: "/about", icon: Info },
  { name: "Contact", path: "/contact", icon: Mail },
  { name: "Privacy Policy", path: "/privacy-policy", icon: Shield },
  { name: "Terms", path: "/terms", icon: FileCheck },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const drawerRef = useRef(null);

  const close = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  // Lock body scroll on mobile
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

  // Close on Escape
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") close();
    };
    if (mobileOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileOpen, close]);

  // Handle sidebar collapse and sync layout margin safely
  useEffect(() => {
    const mainContent = document.querySelector("main");
    if (mainContent) {
      if (isCollapsed) {
        mainContent.classList.add("md:ml-[80px]");
        mainContent.classList.remove("md:ml-[220px]");
      } else {
        mainContent.classList.add("md:ml-[220px]");
        mainContent.classList.remove("md:ml-[80px]");
      }
    }
  }, [isCollapsed]);

  return (
    <>
      {/* ━━ Desktop Sidebar (Collapsible) ━━ */}
      <aside
        className={`hidden md:flex flex-col h-screen fixed left-0 top-0 z-50
                   bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950
                   border-r border-white/[0.08] transition-all duration-300 ease-in-out
                   ${isCollapsed ? "w-[80px]" : "w-[220px]"}`}
        aria-label="Desktop Navigation"
      >
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-9 bg-slate-800 text-slate-400 hover:text-white border border-slate-700 rounded-full p-1 shadow-lg transition-colors z-50"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          aria-expanded={!isCollapsed}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>

        <div
          className={`shrink-0 flex items-center ${
            isCollapsed ? "justify-center" : "justify-center"
          } pt-5 pb-4 border-b border-white/[0.06] mb-3 mx-4 transition-all`}
        >
          <Link href="/" className="group flex items-center gap-3">
            {/* ✅ FIXED: Added priority for faster LCP load */}
            <Image
              src="/logo.png"
              alt="ModifyPDF Logo"
              width={32}
              height={32}
              priority
              className={`w-8 h-8 object-contain drop-shadow-md shrink-0 transition-transform duration-700 ease-in-out ${
                isCollapsed ? "rotate-[360deg]" : ""
              }`}
            />
            {!isCollapsed && (
              <div className="flex flex-col justify-center min-w-[120px] transition-opacity duration-300">
                <span className="text-xl leading-none font-bold bg-gradient-to-r from-yellow-200 to-blue-200 text-transparent bg-clip-text group-hover:opacity-80 transition-opacity tracking-tight whitespace-nowrap">
                  ModifyPDF
                </span>
                <span className="text-xs text-gray-400 mt-1 font-medium uppercase tracking-wide whitespace-nowrap">
                  Free PDF Tools
                </span>
              </div>
            )}
          </Link>
        </div>

        <nav
          className="flex-1 overflow-y-auto px-3 pb-3 custom-scrollbar"
          style={{ scrollbarWidth: "none" }}
        >
          {!isCollapsed && (
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2 transition-opacity duration-300">
              Tools
            </p>
          )}
          <div className="space-y-1">
            {tools.map((tool) => {
              const Icon = tool.icon;
              const isActive = pathname === tool.path;
              return (
                <Link
                  key={tool.path}
                  href={tool.path}
                  className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-xl
                              transition-all duration-150 min-h-[44px]
                              ${
                                isActive
                                  ? "bg-white/[0.1] text-white"
                                  : "text-gray-300 hover:bg-white/[0.1] hover:text-gray-100"
                              }
                              ${isCollapsed ? "justify-center" : ""}`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                                ${
                                  isActive
                                    ? "bg-blue-900"
                                    : "bg-white/[0.06] group-hover:bg-white/[0.08]"
                                }`}
                  >
                    <Icon size={18} className={isActive ? "text-white" : ""} />
                  </div>

                  {!isCollapsed && (
                    <>
                      <span className="text-sm font-medium whitespace-nowrap">
                        {tool.name}
                      </span>
                      {isActive && (
                        <div className="ml-auto w-1.5 h-1.5 bg-blue-400 rounded-full" />
                      )}
                    </>
                  )}

                  {isCollapsed && (
                    <div className="absolute left-full ml-3 px-3 py-1.5 bg-slate-900 text-white text-sm font-medium rounded-md shadow-xl opacity-0 scale-95 translate-x-[-8px] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap z-[100] border border-white/10">
                      {tool.name}
                      <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-slate-900 border-l border-b border-white/10 rotate-45" />
                    </div>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-white/[0.06]">
            {!isCollapsed && (
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2 transition-opacity">
                Resources
              </p>
            )}
            <Link
              href="/blog"
              className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 min-h-[44px]
                          ${
                            pathname.startsWith("/blog")
                              ? "bg-white/[0.1] text-white"
                              : "text-gray-400 hover:bg-white/[0.05] hover:text-gray-200"
                          }
                          ${isCollapsed ? "justify-center" : ""}`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                            ${
                              pathname.startsWith("/blog")
                                ? "bg-blue-600"
                                : "bg-white/[0.06]"
                            }`}
              >
                <BookOpen size={18} />
              </div>
              {!isCollapsed && (
                <span className="text-sm font-medium whitespace-nowrap">
                  Blog
                </span>
              )}

              {isCollapsed && (
                <div className="absolute left-full ml-3 px-3 py-1.5 bg-slate-900 text-white text-sm font-medium rounded-md shadow-xl opacity-0 scale-95 translate-x-[-8px] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap z-[100] border border-white/10">
                  Blog
                  <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-slate-900 border-l border-b border-white/10 rotate-45" />
                </div>
              )}
            </Link>
          </div>
        </nav>

        {!isCollapsed && (
          <div className="shrink-0 px-5 py-4 border-t border-white/[0.06] transition-opacity duration-300">
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`text-xs transition-colors py-1
                              ${
                                pathname === link.path
                                  ? "text-blue-400"
                                  : "text-gray-500 hover:text-gray-300"
                              }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            {/* ✅ FIXED: Dynamic year */}
            <p className="text-xs text-gray-600 mt-3">
              © {new Date().getFullYear()} ModifyPDF
            </p>
          </div>
        )}
      </aside>

      {/* ━━ Mobile Header ━━ */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-40 bg-slate-900 border-b border-white/20 safe-top h-[60px] flex items-center">
        <div className="flex items-center justify-between px-3 w-full">
          <div className="flex items-center gap-1">
            {/* ✅ FIXED: Mobile Touch Target w-12 h-12 */}
            <button
              onClick={() => setMobileOpen(true)}
              className="w-12 h-12 flex items-center justify-center rounded-xl
                         text-gray-300 active:bg-white/10 transition-colors
                         touch-manipulation"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={26} strokeWidth={2.5} />
            </button>

            <Link
              href="/"
              className="flex items-center gap-2 active:opacity-70 transition-opacity ml-1 py-2"
            >
              {/* ✅ FIXED: Added priority for mobile LCP */}
              <Image
                src="/logo.png"
                alt="ModifyPDF Logo"
                width={28}
                height={28}
                priority
                className="w-7 h-7 object-contain"
              />
              <span className="text-lg font-extrabold text-white tracking-tight">
                ModifyPDF
              </span>
            </Link>
          </div>

          {/* ✅ FIXED: Increased size for mobile touch target */}
          <Link
            href="/merge-pdf"
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 active:bg-white/20 
                       border border-white/10 text-white px-4 py-2.5 rounded-full shadow-sm 
                       transition-colors touch-manipulation min-h-[44px]"
          >
            <span className="text-sm font-bold tracking-wide">Merge</span>
            <ArrowRight size={16} strokeWidth={2.5} />
          </Link>
        </div>
      </header>

      {/* ━━ Mobile Overlay ━━ */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-all duration-300
                    ${
                      mobileOpen ? "visible" : "invisible pointer-events-none"
                    }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300
                      ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={close}
          aria-label="Close modal background"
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
          aria-label="Mobile Navigation menu"
        >
          <div className="shrink-0 flex items-center justify-between px-5 h-[60px] border-b border-white/10">
            <Link
              href="/"
              onClick={close}
              className="flex items-center gap-2 py-2"
            >
              <Image
                src="/logo.png"
                alt="ModifyPDF Logo"
                width={28}
                height={28}
                className="w-7 h-7 object-contain"
              />
              <span className="text-lg font-bold text-white">ModifyPDF</span>
            </Link>
            {/* ✅ FIXED: Mobile Touch Target w-12 h-12 */}
            <button
              onClick={close}
              className="w-12 h-12 flex items-center justify-center rounded-xl
                         text-gray-400 active:bg-white/10 transition-colors
                         touch-manipulation -mr-2"
              aria-label="Close menu"
            >
              <X size={26} />
            </button>
          </div>

          <nav
            className="flex-1 overflow-y-auto overscroll-contain py-3 px-3"
            style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}
          >
            {/* ✅ FIXED: Font sizes scaled up */}
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
              Tools
            </p>
            <div className="space-y-1">
              {tools.map((tool) => {
                const Icon = tool.icon;
                const isActive = pathname === tool.path;
                return (
                  <Link
                    key={tool.path}
                    href={tool.path}
                    onClick={close}
                    // ✅ FIXED: Mobile Touch Target min-h-[48px]
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl min-h-[48px]
                                transition-colors touch-manipulation
                                ${
                                  isActive
                                    ? "bg-white/10 text-white"
                                    : "text-gray-300 active:bg-white/5"
                                }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0
                                  ${
                                    isActive
                                      ? "bg-blue-600 text-white"
                                      : "bg-white/5 text-gray-400"
                                  }`}
                    >
                      <Icon size={20} />
                    </div>
                    <span
                      className={`text-base flex-1 ${
                        isActive ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {tool.name}
                    </span>
                    {isActive ? (
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                    ) : (
                      <ChevronRight size={18} className="text-gray-500" />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
                Resources
              </p>
              <Link
                href="/blog"
                onClick={close}
                // ✅ FIXED: Mobile Touch Target min-h-[48px]
                className={`flex items-center gap-3 px-3 py-3 rounded-xl min-h-[48px]
                            transition-colors touch-manipulation
                            ${
                              pathname.startsWith("/blog")
                                ? "bg-white/10 text-white"
                                : "text-gray-300 active:bg-white/5"
                            }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0
                              ${
                                pathname.startsWith("/blog")
                                  ? "bg-blue-600 text-white"
                                  : "bg-white/5 text-gray-400"
                              }`}
                >
                  <BookOpen size={20} />
                </div>
                <span
                  className={`text-base flex-1 ${
                    pathname.startsWith("/blog")
                      ? "font-semibold"
                      : "font-medium"
                  }`}
                >
                  Blog
                </span>
                <ChevronRight size={18} className="text-gray-500" />
              </Link>
            </div>
          </nav>

          <div className="shrink-0 border-t border-white/10 px-4 py-5 safe-bottom">
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={close}
                    // ✅ FIXED: Increased height and font size for touching
                    className={`flex items-center gap-2 px-3 py-3 rounded-lg min-h-[44px]
                                text-sm transition-colors touch-manipulation
                                ${
                                  pathname === link.path
                                    ? "text-blue-400 bg-blue-500/10 font-medium"
                                    : "text-gray-400 active:bg-white/5"
                                }`}
                  >
                    <Icon size={16} />
                    {link.name}
                  </Link>
                );
              })}
            </div>
            <p className="text-xs text-gray-600 text-center mt-5">
              © {new Date().getFullYear()} ModifyPDF
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

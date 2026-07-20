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
import { useSidebar } from "@/components/SidebarContext";

// ---------------------------------------------------------------------------
// Navigation Data
// ---------------------------------------------------------------------------
const TOOLS = [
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

const RESOURCES = [{ name: "Blog", path: "/blog", icon: BookOpen }];

const FOOTER_LINKS = [
  { name: "About", path: "/about", icon: Info },
  { name: "Contact", path: "/contact", icon: Mail },
  { name: "Privacy Policy", path: "/privacy-policy", icon: Shield },
  { name: "Terms", path: "/terms", icon: FileCheck },
];

// ---------------------------------------------------------------------------
// Collapsed Tooltip (desktop only)
// ---------------------------------------------------------------------------
function CollapsedTooltip({ label }) {
  return (
    <span
      className="
        absolute left-full ml-4 px-3 py-1.5
        bg-white text-slate-950 text-sm font-semibold
        rounded-lg shadow-xl border border-slate-200
        opacity-0 scale-95 -translate-x-2
        group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0
        transition-all duration-200 pointer-events-none whitespace-nowrap z-[100]
      "
      role="tooltip"
    >
      {label}
      <span
        className="
          absolute right-full top-1/2 -translate-y-1/2
          border-4 border-transparent border-r-white
        "
        aria-hidden="true"
      />
    </span>
  );
}

// ---------------------------------------------------------------------------
// Desktop Nav Link
// ---------------------------------------------------------------------------
function DesktopNavLink({ tool, isActive, isCollapsed }) {
  const Icon = tool.icon;

  return (
    <Link
      href={tool.path}
      aria-current={isActive ? "page" : undefined}
      className={`
        group relative flex items-center gap-3 px-3 py-2.5 rounded-xl
        transition-all duration-200 min-h-[44px] outline-none
        focus-visible:ring-2 focus-visible:ring-cyan-400
        ${isCollapsed ? "justify-center" : ""}
        ${
          isActive
            ? "bg-white text-slate-950 shadow-lg shadow-slate-950/20"
            : "text-slate-300 hover:translate-x-1 hover:bg-white/[0.07] hover:text-white"
        }
      `}
    >
      {isActive && !isCollapsed && (
        <span
          className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-cyan-600"
          aria-hidden="true"
        />
      )}

      <span
        className={`
          w-8 h-8 rounded-lg flex items-center justify-center shrink-0
          transition-colors
          ${
            isActive
              ? "bg-cyan-50 text-cyan-700"
              : "bg-white/[0.06] text-cyan-100/70 group-hover:bg-cyan-500/15 group-hover:text-cyan-100"
          }
        `}
        aria-hidden="true"
      >
        <Icon size={18} />
      </span>

      {!isCollapsed && (
        <>
          <span className="text-sm font-medium whitespace-nowrap flex-1">
            {tool.name}
          </span>
          {isActive && (
            <span
              className="w-1.5 h-1.5 bg-cyan-600 rounded-full"
              aria-hidden="true"
            />
          )}
        </>
      )}

      {isCollapsed && <CollapsedTooltip label={tool.name} />}
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Mobile Nav Link
// ---------------------------------------------------------------------------
function MobileNavLink({ tool, isActive, onClick }) {
  const Icon = tool.icon;

  return (
    <Link
      href={tool.path}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`
        flex items-center gap-3 px-3 py-3 rounded-xl min-h-[48px]
        transition-colors touch-manipulation outline-none
        focus-visible:ring-2 focus-visible:ring-cyan-400
        ${isActive ? "bg-white text-slate-950" : "text-slate-300 active:bg-white/5"}
      `}
    >
      <span
        className={`
          w-10 h-10 rounded-xl flex items-center justify-center shrink-0
          ${isActive ? "bg-cyan-50 text-cyan-700" : "bg-white/5 text-cyan-100/70"}
        `}
        aria-hidden="true"
      >
        <Icon size={20} />
      </span>
      <span
        className={`text-base flex-1 ${isActive ? "font-semibold" : "font-medium"}`}
      >
        {tool.name}
      </span>
      {isActive ? (
        <span className="w-2 h-2 bg-cyan-600 rounded-full" aria-hidden="true" />
      ) : (
        <ChevronRight size={18} className="text-gray-500" aria-hidden="true" />
      )}
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Section Label
// ---------------------------------------------------------------------------
function SectionLabel({ label, hidden }) {
  if (hidden) return null;
  return (
    <p className="text-[11px] font-black text-cyan-100/40 uppercase tracking-[0.22em] px-3 mb-2">
      {label}
    </p>
  );
}

// ---------------------------------------------------------------------------
// Sidebar
// ---------------------------------------------------------------------------
export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Collapsed state now lives in SidebarContext
  // so AppShell can read it and apply the correct margin
  const { isCollapsed, toggleCollapsed } = useSidebar();

  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);

  // ---------------------------------------------------------------------------
  // Active check
  // ---------------------------------------------------------------------------
  const isToolActive = useCallback(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
    [pathname],
  );

  // ---------------------------------------------------------------------------
  // Close mobile drawer on route change
  // ---------------------------------------------------------------------------
  const close = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  // ---------------------------------------------------------------------------
  // Lock body scroll when mobile drawer is open
  // ---------------------------------------------------------------------------
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // ---------------------------------------------------------------------------
  // Escape key closes drawer and returns focus
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        close();
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, close]);

  // ---------------------------------------------------------------------------
  // Focus trap inside mobile drawer
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!mobileOpen || !drawerRef.current) return;

    const drawer = drawerRef.current;
    const focusable = drawer.querySelectorAll(
      'a, button, [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    first?.focus();

    const handleTab = (e) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    drawer.addEventListener("keydown", handleTab);
    return () => drawer.removeEventListener("keydown", handleTab);
  }, [mobileOpen]);

  // ---------------------------------------------------------------------------
  // Close handler with focus return
  // ---------------------------------------------------------------------------
  const handleClose = useCallback(() => {
    close();
    menuButtonRef.current?.focus();
  }, [close]);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <>
      {/* ══════════════════════════════════════════
          Desktop Sidebar
      ══════════════════════════════════════════ */}
      <aside
        className={`
          hidden md:flex flex-col h-screen fixed left-0 top-0 z-50
          bg-[#101820] border-r border-white/[0.08]
          shadow-2xl shadow-slate-950/20
          transition-[width] duration-300 ease-in-out
          ${isCollapsed ? "w-[80px]" : "w-[220px]"}
        `}
        aria-label="Main navigation"
      >
        {/* Collapse toggle */}
        <button
          onClick={toggleCollapsed}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isCollapsed}
          className="
            absolute -right-3 top-8 z-50 rounded-full
            border border-white/10 bg-white p-1
            text-slate-600 shadow-lg
            transition-transform hover:scale-105 hover:text-cyan-700
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400
          "
        >
          {isCollapsed ? (
            <ChevronRight size={16} aria-hidden="true" />
          ) : (
            <ChevronLeft size={16} aria-hidden="true" />
          )}
        </button>

        {/* Logo */}
        <div className="shrink-0 flex items-center justify-center pt-5 pb-5 border-b border-white/[0.08] mb-4 mx-4">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            aria-label="ModifyPDF home"
          >
            <Image
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              priority
              aria-hidden="true"
              className={`
                w-8 h-8 object-contain drop-shadow-md shrink-0
                transition-transform duration-700 ease-in-out
                ${isCollapsed ? "rotate-180" : "rotate-0"}
              `}
            />
            {!isCollapsed && (
              <div className="flex flex-col justify-center min-w-[120px]">
                <span className="text-xl leading-none font-serif tracking-tight text-white group-hover:text-cyan-100 transition-colors whitespace-nowrap">
                  ModifyPDF
                </span>
                <span className="text-[11px] text-cyan-200/60 mt-1 font-bold uppercase tracking-[0.18em] whitespace-nowrap">
                  Free PDF Tools
                </span>
              </div>
            )}
          </Link>
        </div>

        {/* Nav */}
        <nav
          className="flex-1 overflow-y-auto px-3 pb-3"
          style={{ scrollbarWidth: "none" }}
          aria-label="Tool navigation"
        >
          <SectionLabel label="Tools" hidden={isCollapsed} />
          <ul className="space-y-1 list-none">
            {TOOLS.map((tool) => (
              <li key={tool.path}>
                <DesktopNavLink
                  tool={tool}
                  isActive={isToolActive(tool.path)}
                  isCollapsed={isCollapsed}
                />
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-white/[0.08]">
            <SectionLabel label="Resources" hidden={isCollapsed} />
            <ul className="space-y-1 list-none">
              {RESOURCES.map((item) => (
                <li key={item.path}>
                  <DesktopNavLink
                    tool={item}
                    isActive={isToolActive(item.path)}
                    isCollapsed={isCollapsed}
                  />
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Footer links */}
        {!isCollapsed && (
          <div className="shrink-0 px-4 py-4 border-t border-white/[0.08]">
            <nav aria-label="Footer navigation">
              <div className="flex flex-wrap gap-x-3 gap-y-2">
                {FOOTER_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    aria-current={pathname === link.path ? "page" : undefined}
                    className={`
                      text-xs transition-colors py-1 rounded
                      focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400
                      ${
                        pathname === link.path
                          ? "text-cyan-300"
                          : "text-slate-500 hover:text-slate-300"
                      }
                    `}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </nav>
            <p className="text-xs text-gray-600 mt-3">
              © {new Date().getFullYear()} ModifyPDF
            </p>
          </div>
        )}
      </aside>

      {/* ══════════════════════════════════════════
          Mobile Header
      ══════════════════════════════════════════ */}
      <header
        className="
          md:hidden fixed top-0 left-0 right-0 z-40
          bg-[#101820] border-b border-white/10
          safe-top h-[60px] flex items-center
          shadow-lg shadow-slate-950/20
        "
        aria-label="Mobile header"
      >
        <div className="flex items-center justify-between px-3 w-full">
          <div className="flex items-center gap-1">
            <button
              ref={menuButtonRef}
              onClick={() => setMobileOpen(true)}
              className="
                w-12 h-12 flex items-center justify-center rounded-xl
                text-slate-200 active:bg-white/10 transition-colors
                touch-manipulation focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-cyan-400
              "
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
            >
              <Menu size={26} strokeWidth={2.5} aria-hidden="true" />
            </button>

            <Link
              href="/"
              className="flex items-center gap-2 active:opacity-70 transition-opacity ml-1 py-2"
              aria-label="ModifyPDF home"
            >
              <Image
                src="/logo.png"
                alt=""
                width={28}
                height={28}
                priority
                aria-hidden="true"
                className="w-7 h-7 object-contain"
              />
              <span className="text-lg font-serif text-white tracking-tight">
                ModifyPDF
              </span>
            </Link>
          </div>

          <Link
            href="/merge-pdf"
            className="
              flex items-center gap-1.5 bg-cyan-600 hover:bg-cyan-500
              active:bg-cyan-700 border border-cyan-500 text-white
              px-4 py-2.5 rounded-full shadow-sm transition-colors
              touch-manipulation min-h-[44px]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300
            "
          >
            <span className="text-sm font-bold tracking-wide">Merge</span>
            <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* ══════════════════════════════════════════
          Mobile Backdrop
      ══════════════════════════════════════════ */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={handleClose}
          aria-hidden="true"
        />
      )}

      {/* ══════════════════════════════════════════
          Mobile Drawer
      ══════════════════════════════════════════ */}
      <aside
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`
          md:hidden fixed top-0 left-0 h-full z-50
          w-[280px] max-w-[85vw]
          bg-[#101820] border-r border-white/10 shadow-2xl
          transition-transform duration-300 ease-out
          flex flex-col safe-top
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Drawer header */}
        <div className="shrink-0 flex items-center justify-between px-5 h-[60px] border-b border-white/10">
          <Link
            href="/"
            onClick={handleClose}
            className="flex items-center gap-2 py-2"
            aria-label="ModifyPDF home"
          >
            <Image
              src="/logo.png"
              alt=""
              width={28}
              height={28}
              aria-hidden="true"
              className="w-7 h-7 object-contain"
            />
            <span className="text-lg font-serif text-white">ModifyPDF</span>
          </Link>
          <button
            onClick={handleClose}
            className="
              w-12 h-12 flex items-center justify-center rounded-xl
              text-gray-400 active:bg-white/10 transition-colors
              touch-manipulation -mr-2
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400
            "
            aria-label="Close navigation menu"
          >
            <X size={26} aria-hidden="true" />
          </button>
        </div>

        {/* Drawer nav */}
        <nav
          className="flex-1 overflow-y-auto overscroll-contain py-3 px-3"
          style={{ scrollbarWidth: "none" }}
          aria-label="Mobile tool navigation"
        >
          <SectionLabel label="Tools" />
          <ul className="space-y-1 list-none">
            {TOOLS.map((tool) => (
              <li key={tool.path}>
                <MobileNavLink
                  tool={tool}
                  isActive={isToolActive(tool.path)}
                  onClick={handleClose}
                />
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-white/10">
            <SectionLabel label="Resources" />
            <ul className="space-y-1 list-none">
              {RESOURCES.map((item) => (
                <li key={item.path}>
                  <MobileNavLink
                    tool={item}
                    isActive={isToolActive(item.path)}
                    onClick={handleClose}
                  />
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Drawer footer */}
        <div className="shrink-0 border-t border-white/10 px-4 py-5 safe-bottom">
          <nav aria-label="Mobile footer navigation">
            <div className="grid grid-cols-2 gap-2">
              {FOOTER_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={handleClose}
                    aria-current={pathname === link.path ? "page" : undefined}
                    className={`
                      flex items-center gap-2 px-3 py-3 rounded-lg min-h-[44px]
                      text-sm transition-colors touch-manipulation
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400
                      ${
                        pathname === link.path
                          ? "text-cyan-200 bg-cyan-500/10 font-medium"
                          : "text-slate-400 active:bg-white/5"
                      }
                    `}
                  >
                    <Icon size={16} aria-hidden="true" />
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </nav>
          <p className="text-xs text-gray-600 text-center mt-5">
            © {new Date().getFullYear()} ModifyPDF
          </p>
        </div>
      </aside>
    </>
  );
}

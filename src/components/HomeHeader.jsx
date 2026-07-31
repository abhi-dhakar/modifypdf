// src/components/HomeHeader.jsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Archive,
  ArrowRight,
  ChevronDown,
  Combine,
  FileImage,
  FileText,
  Lock,
  Menu,
  RotateCw,
  Scissors,
  Stamp,
  Unlock,
  X,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  TOOL CATEGORIES — only pages you already have                      */
/* ------------------------------------------------------------------ */
const TOOL_CATEGORIES = [
  {
    category: "Manage PDF",
    tools: [
      {
        name: "Merge PDF",
        path: "/merge-pdf",
        icon: Combine,
        color: "bg-red-500 text-white",
      },
      {
        name: "Split PDF",
        path: "/split-pdf",
        icon: Scissors,
        color: "bg-red-500 text-white",
      },
      {
        name: "Rotate PDF",
        path: "/rotate-pdf",
        icon: RotateCw,
        color: "bg-red-500 text-white",
      },
    ],
  },
  {
    category: "PDF Optimization",
    tools: [
      {
        name: "Compress PDF",
        path: "/compress-pdf",
        icon: Archive,
        color: "bg-green-500 text-white",
      },
      {
        name: "Add Watermark",
        path: "/add-watermark",
        icon: Stamp,
        color: "bg-green-500 text-white",
      },
    ],
  },
  {
    category: "Convert to PDF",
    tools: [
      {
        name: "JPG to PDF",
        path: "/jpg-to-pdf",
        icon: FileImage,
        color: "bg-yellow-400 text-white",
      },
      {
        name: "Word to PDF",
        path: "/word-to-pdf",
        icon: FileText,
        color: "bg-blue-500 text-white",
      },
    ],
  },
  {
    category: "Convert from PDF",
    tools: [
      {
        name: "PDF to JPG",
        path: "/pdf-to-jpg",
        icon: FileImage,
        color: "bg-yellow-400 text-white",
      },
      {
        name: "PDF to Word",
        path: "/pdf-to-word",
        icon: FileText,
        color: "bg-blue-500 text-white",
      },
    ],
  },
  {
    category: "PDF Protection",
    tools: [
      {
        name: "Lock PDF",
        path: "/lock-pdf",
        icon: Lock,
        color: "bg-blue-600 text-white",
      },
      {
        name: "Unlock PDF",
        path: "/unlock-pdf",
        icon: Unlock,
        color: "bg-blue-600 text-white",
      },
    ],
  },
];

const NAV_LINKS = [
  { name: "Compress PDF", path: "/compress-pdf" },
  { name: "Add watermark", path: "/add-watermark" },
  { name: "Lock PDF", path: "/lock-pdf" },
  { name: "Blogs", path: "/blog" },
  { name: "About", path: "/about" },
];

/* ------------------------------------------------------------------ */
/*  BRAND                                                              */
/* ------------------------------------------------------------------ */
function Brand() {
  return (
    <Link
      href="/"
      aria-label="ModifyPDF — go to homepage"
      className="flex items-center gap-2"
    >
      <div className="flex h-8 w-8 items-center justify-center overflow-hidden bg-red-100">
        <Image src="/logo.png" alt="ModifyPDF logo" width={32} height={32} />
      </div>
      <span className="text-lg font-black tracking-tight text-gray-900">
        Modify<span className="text-red-600">PDF</span>
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/*  HEADER                                                             */
/* ------------------------------------------------------------------ */
export default function HomeHeader({ mobileFixed = false } = {}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const close = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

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
      } else if (document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    drawer.addEventListener("keydown", handleTab);
    return () => drawer.removeEventListener("keydown", handleTab);
  }, [mobileOpen]);

  return (
    <>
      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <header
        className={`w-full border-b border-gray-200 bg-white/90 backdrop-blur-md ${mobileFixed ? "fixed inset-x-0 top-0 z-50" : "sticky top-0 z-50"}`}
        aria-label="Site header"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 sm:px-8">
          {/* Left */}
          <div className="flex items-center gap-2">
            <button
              ref={menuButtonRef}
              onClick={() => setMobileOpen(true)}
              className="sm:hidden inline-flex h-10 w-10 items-center justify-center text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="home-mobile-drawer"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
            <Brand />
          </div>

          {/* Desktop Nav */}
          <nav
            className="hidden items-center gap-8 text-sm font-medium text-gray-700 sm:flex"
            aria-label="Main navigation"
          >
            {/* ── Tools mega dropdown ── */}
            <div className="group relative">
              <button
                type="button"
                className="inline-flex text-gray-800 font-semibold items-center gap-1.5 px-3 py-2 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                aria-haspopup="true"
              >
                All PDF Tools
                <ChevronDown
                  size={14}
                  className="transition-transform duration-200 group-hover:rotate-180"
                  aria-hidden="true"
                />
              </button>

              {/* Mega panel */}
              <div className="invisible fixed left-1/2 top-13 z-50 w-[min(1100px,75vw)] -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="border border-gray-300 bg-white p-8 shadow-2xl shadow-gray-300/40">
                  {/* 5-column grid — one per category */}
                  <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {TOOL_CATEGORIES.map(({ category, tools }) => (
                      <div key={category} className="min-w-[160px]">
                        {/* Category label */}
                        <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                          {category}
                        </p>

                        {/* Tools list */}
                        <ul className="space-y-2 list-none">
                          {tools.map((tool) => {
                            const Icon = tool.icon;
                            return (
                              <li key={tool.path}>
                                <Link
                                  href={tool.path}
                                  role="menuitem"
                                  className="group/item flex items-center gap-2.5 py-1 focus-visible:outline-none"
                                >
                                  <span
                                    className={`flex h-7 w-7 shrink-0 items-center justify-center ${tool.color}`}
                                    aria-hidden="true"
                                  >
                                    <Icon size={14} strokeWidth={2.2} />
                                  </span>
                                  <span className="text-sm font-medium text-gray-800 transition-colors group-hover/item:text-red-600">
                                    {tool.name}
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                aria-current={pathname === link.path ? "page" : undefined}
                className="px-2 py-2 transition-colors font-semibold text-gray-800 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <Link
              href="/merge-pdf"
              className="hidden sm:inline-flex items-center gap-2 bg-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              Get Started <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              href="/merge-pdf"
              className="inline-flex sm:hidden items-center gap-1.5 bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              Start <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Mobile Backdrop ──────────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm sm:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile Drawer ────────────────────────────────────────────────── */}
      <aside
        id="home-mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`
          fixed top-0 left-0 z-[70] h-full w-[340px] max-w-[88vw]
          bg-white shadow-2xl transition-transform duration-300 ease-out sm:hidden
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Drawer header */}
        <div className="flex h-[56px] items-center justify-between border-b border-gray-100 px-5">
          <Brand />
          <button
            onClick={close}
            className="inline-flex h-10 w-10 items-center justify-center text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            aria-label="Close navigation menu"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex h-[calc(100%-56px)] flex-col">
          <nav
            className="flex-1 overflow-y-auto px-4 py-5"
            aria-label="Mobile tools navigation"
          >
            {TOOL_CATEGORIES.map(({ category, tools }) => (
              <div key={category} className="mb-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                  {category}
                </p>
                <ul className="space-y-1 list-none">
                  {tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <li key={tool.path}>
                        <Link
                          href={tool.path}
                          onClick={close}
                          className="flex items-center gap-3 py-2 focus-visible:outline-none"
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center ${tool.color}`}
                            aria-hidden="true"
                          >
                            <Icon size={15} strokeWidth={2.2} />
                          </span>
                          <span className="text-sm font-medium text-gray-800">
                            {tool.name}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* More links */}
            <div className="mt-2 border-t border-gray-100 pt-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                More
              </p>
              <ul className="space-y-1 list-none">
                {NAV_LINKS.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      onClick={close}
                      aria-current={pathname === link.path ? "page" : undefined}
                      className="flex items-center px-1 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:text-red-600 focus-visible:outline-none"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Drawer footer */}
          <div className="border-t border-gray-100 p-4">
            <Link
              href="/merge-pdf"
              onClick={close}
              className="inline-flex w-full items-center justify-center gap-2 bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              Get Started <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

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

const TOOLS = [
  {
    name: "Merge PDF",
    path: "/merge-pdf",
    icon: Combine,
    desc: "Combine multiple PDFs into one document.",
    color: "bg-orange-500 text-white",
  },
  {
    name: "Split PDF",
    path: "/split-pdf",
    icon: Scissors,
    desc: "Extract pages or split into ranges.",
    color: "bg-blue-500 text-white",
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    icon: Archive,
    desc: "Reduce file size without quality loss.",
    color: "bg-green-500 text-white",
  },
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    icon: FileText,
    desc: "Convert PDF to editable .docx format.",
    color: "bg-indigo-500 text-white",
  },
  {
    name: "Word to PDF",
    path: "/word-to-pdf",
    icon: FileText,
    desc: "Turn .doc/.docx files into PDF.",
    color: "bg-violet-500 text-white",
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    icon: FileImage,
    desc: "Convert images into a PDF document.",
    color: "bg-pink-500 text-white",
  },
  {
    name: "PDF to JPG",
    path: "/pdf-to-jpg",
    icon: FileImage,
    desc: "Convert PDF pages to images.",
    color: "bg-rose-500 text-white",
  },
  {
    name: "Rotate PDF",
    path: "/rotate-pdf",
    icon: RotateCw,
    desc: "Fix upside-down or sideways pages.",
    color: "bg-amber-500 text-white",
  },
  {
    name: "Add Watermark",
    path: "/add-watermark",
    icon: Stamp,
    desc: "Stamp text onto every PDF page.",
    color: "bg-teal-500 text-white",
  },
  {
    name: "Lock PDF",
    path: "/lock-pdf",
    icon: Lock,
    desc: "Password-protect your PDF file.",
    color: "bg-red-500 text-white",
  },
  {
    name: "Unlock PDF",
    path: "/unlock-pdf",
    icon: Unlock,
    desc: "Remove password from a PDF.",
    color: "bg-emerald-500 text-white",
  },
];

const NAV_LINKS = [
  { name: "Blog", path: "/blog" },
  { name: "About", path: "/about" },
];

function Brand() {
  return (
    <Link
      href="/"
      aria-label="ModifyPDF — go to homepage"
      className="flex items-center gap-2"
    >
      <div className="flex h-8 w-8 items-center justify-center overflow-hidden  bg-red-100">
        <Image src="/logo.png" alt="ModifyPDF logo" width={32} height={32} />
      </div>
      <span className="text-lg font-black tracking-tight text-gray-900">
        Modify<span className="text-red-600">PDF</span>
      </span>
    </Link>
  );
}

export default function HomeHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const close = useCallback(() => {
    setMobileOpen(false);
  }, []);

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
        className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md"
        aria-label="Site header"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          {/* Left side */}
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
            <div className="group relative">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-2 transition-colors hover:bg-gray-200 hover:text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                aria-haspopup="true"
              >
                Tools
                <ChevronDown
                  size={14}
                  className="transition-transform duration-200 group-hover:rotate-180"
                  aria-hidden="true"
                />
              </button>

              {/* Mega dropdown */}
              <div className="invisible absolute -left-80 top-full z-50 w-[950px] translate-y-2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className=" border border-gray-300 bg-white p-4 shadow-2xl shadow-gray-200/80">
                  <div className="mb-3 px-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                      All PDF Tools
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {TOOLS.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <Link
                          key={tool.path}
                          href={tool.path}
                          role="menuitem"
                          className="group/item flex items-center gap-3 px-3 py-2.5 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center ${tool.color}`}
                            aria-hidden="true"
                          >
                            <Icon size={15} />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-gray-900">
                              {tool.name}
                            </span>
                            <span className="block truncate text-xs text-gray-500">
                              {tool.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                aria-current={pathname === link.path ? "page" : undefined}
                className="px-3 py-2 transition-colors hover:bg-red-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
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

      {/* ── Mobile Backdrop ───────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm sm:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile Drawer ─────────────────────────────────────────────── */}
      <aside
        id="home-mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`
          fixed top-0 left-0 z-[70] h-full w-[320px] max-w-[88vw]
          bg-white shadow-2xl transition-transform duration-300 ease-out sm:hidden
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Drawer header */}
        <div className="flex h-[60px] items-center justify-between border-b border-gray-100 px-5">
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
        <div className="flex h-[calc(100%-60px)] flex-col">
          <nav
            className="flex-1 overflow-y-auto px-3 py-4"
            aria-label="Mobile tools navigation"
          >
            <p className="mb-3 px-3 text-[10px] font-black uppercase tracking-widest text-gray-400">
              PDF Tools
            </p>

            <ul className="space-y-1 list-none">
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <li key={tool.path}>
                    <Link
                      href={tool.path}
                      onClick={close}
                      className="flex items-center gap-3 px-3 py-3 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center ${tool.color}`}
                        aria-hidden="true"
                      >
                        <Icon size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-gray-900">
                          {tool.name}
                        </span>
                        <span className="block truncate text-xs text-gray-500">
                          {tool.desc}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-widest text-gray-400">
                More
              </p>
              <ul className="space-y-1 list-none">
                {NAV_LINKS.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      onClick={close}
                      aria-current={pathname === link.path ? "page" : undefined}
                      className="flex items-center px-3 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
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

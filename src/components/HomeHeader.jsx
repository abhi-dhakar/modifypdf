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
/*  TOOL CATEGORIES — one playful accent per group                     */
/* ------------------------------------------------------------------ */
const TOOL_CATEGORIES = [
  {
    category: "Manage PDF",
    tools: [
      {
        name: "Merge PDF",
        path: "/merge-pdf",
        icon: Combine,
        color: "bg-nb-lemon text-nb-ink",
      },
      {
        name: "Split PDF",
        path: "/split-pdf",
        icon: Scissors,
        color: "bg-nb-sky text-nb-ink",
      },
      {
        name: "Rotate PDF",
        path: "/rotate-pdf",
        icon: RotateCw,
        color: "bg-nb-lilac text-nb-ink",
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
        color: "bg-nb-lime text-nb-ink",
      },
      {
        name: "Add Watermark",
        path: "/add-watermark",
        icon: Stamp,
        color: "bg-nb-berry text-nb-ink",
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
        color: "bg-nb-tangerine text-nb-ink",
      },
      {
        name: "Word to PDF",
        path: "/word-to-pdf",
        icon: FileText,
        color: "bg-nb-mint text-nb-ink",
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
        color: "bg-nb-tangerine text-nb-ink",
      },
      {
        name: "PDF to Word",
        path: "/pdf-to-word",
        icon: FileText,
        color: "bg-nb-mint text-nb-ink",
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
        color: "bg-nb-coral text-nb-ink",
      },
      {
        name: "Unlock PDF",
        path: "/unlock-pdf",
        icon: Unlock,
        color: "bg-nb-coral text-nb-ink",
      },
    ],
  },
];

const NAV_LINKS = [
  { name: "Compress", path: "/compress-pdf" },
  { name: "Watermark", path: "/add-watermark" },
  { name: "Blog", path: "/blog" },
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
      className="group flex items-center gap-2.5"
    >
      <span className="flex h-9 w-9 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon shadow-nb-xs transition-transform group-hover:-rotate-6">
        <Image src="/logo.png" alt="" width={22} height={22} />
      </span>
      <span className="font-display text-[19px] leading-none tracking-tight text-nb-ink">
        Modify
        <span className="text-nb-coral-deep">PDF</span>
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
        className={`w-full border-b-[3px] border-nb-ink bg-nb-cream ${ mobileFixed ? "fixed inset-x-0 top-0 z-50" : "sticky top-0 z-50" }`}
        aria-label="Site header"
      >
        <div className="mx-auto flex h-[56px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          {/* Left */}
          <div className="flex items-center gap-2">
            <button
              ref={menuButtonRef}
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center border-[3px] border-nb-ink bg-nb-paper text-nb-ink shadow-nb-xs transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 sm:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="home-mobile-drawer"
            >
              <Menu size={20} strokeWidth={2.6} aria-hidden="true" />
            </button>
            <Brand />
          </div>

          {/* Desktop Nav */}
          <nav
            className="hidden items-center gap-1 text-sm font-bold text-nb-ink sm:flex"
            aria-label="Main navigation"
          >
            {/* ── Tools mega dropdown ── */}
            <div className="group relative">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 border-[2.5px] border-nb-ink bg-nb-lemon px-3.5 py-2 text-xs font-bold uppercase tracking-widest text-nb-ink shadow-nb-xs transition-transform hover:-translate-y-0.5 focus-visible:outline-none"
                aria-haspopup="true"
              >
                All PDF Tools
                <ChevronDown
                  size={14}
                  strokeWidth={3}
                  className="transition-transform duration-200 group-hover:rotate-180"
                  aria-hidden="true"
                />
              </button>

              {/* Mega panel */}
              <div className="invisible fixed left-1/2 top-[62px] z-50 w-[min(1080px,80vw)] -translate-x-1/2 translate-y-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="border-[3px] border-nb-ink bg-nb-cream p-7 shadow-nb-lg">
                  <div className="mb-6 flex items-center justify-between gap-4 border-b-[3px] border-nb-ink pb-3">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-nb-ink">
                      11 free tools — no sign-up, ever
                    </p>
                    <Link
                      href="/#tools"
                      role="menuitem"
                      className="nb-chip-cream nb-chip text-[10px] hover:bg-nb-lemon"
                    >
                      See all
                    </Link>
                  </div>

                  {/* 5-column grid — one per category */}
                  <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {TOOL_CATEGORIES.map(({ category, tools }) => (
                      <div key={category} className="min-w-[150px]">
                        <p className="mb-4 border-b-2 border-dashed border-nb-ink/40 pb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nb-ink-soft">
                          {category}
                        </p>

                        <ul className="space-y-2.5 list-none">
                          {tools.map((tool) => {
                            const Icon = tool.icon;
                            return (
                              <li key={tool.path}>
                                <Link
                                  href={tool.path}
                                  role="menuitem"
                                  className="group/item flex items-center gap-2.5 focus-visible:outline-none"
                                >
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center border-2 border-nb-ink ${tool.color} transition-transform group-hover/item:-rotate-6`}
                                    aria-hidden="true"
                                  >
                                    <Icon size={15} strokeWidth={2.4} />
                                  </span>
                                  <span className="text-sm font-bold text-nb-ink transition-colors group-hover/item:text-nb-coral-deep">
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
                className={`border-2 px-3.5 py-2 text-sm font-bold uppercase tracking-wide transition-all focus-visible:outline-none ${
                  pathname === link.path
                    ? "border-nb-ink bg-nb-ink text-nb-cream"
                    : "border-transparent text-nb-ink hover:border-nb-ink hover:bg-nb-lemon"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <Link
              href="/merge-pdf"
              className="nb-btn nb-btn-coral hidden sm:inline-flex"
            >
              Merge a PDF <ArrowRight size={15} strokeWidth={3} aria-hidden="true" />
            </Link>
            <Link
              href="/merge-pdf"
              className="nb-btn nb-btn-coral nb-btn-sm sm:hidden"
            >
              Start <ArrowRight size={13} strokeWidth={3} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Mobile Backdrop ──────────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] bg-nb-ink/60 sm:hidden"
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
        className={`fixed left-0 top-0 z-[70] h-full w-[340px] max-w-[90vw] border-r-[3px] border-nb-ink bg-nb-cream shadow-nb-lg transition-transform duration-300 ease-out sm:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Drawer header */}
        <div className="flex h-[56px] items-center justify-between border-b-[3px] border-nb-ink bg-nb-lemon px-4">
          <Brand />
          <button
            onClick={close}
            className="inline-flex h-10 w-10 items-center justify-center border-[3px] border-nb-ink bg-nb-paper text-nb-ink shadow-nb-xs transition-transform hover:rotate-6"
            aria-label="Close navigation menu"
          >
            <X size={20} strokeWidth={2.6} aria-hidden="true" />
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
                <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-nb-ink-soft">
                  {category}
                </p>
                <ul className="space-y-1.5 list-none">
                  {tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <li key={tool.path}>
                        <Link
                          href={tool.path}
                          onClick={close}
                          className="flex items-center gap-3 border-2 border-nb-ink bg-nb-paper px-2.5 py-2 text-sm font-bold text-nb-ink shadow-nb-xs transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center border-2 border-nb-ink ${tool.color}`}
                            aria-hidden="true"
                          >
                            <Icon size={15} strokeWidth={2.4} />
                          </span>
                          <span>{tool.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* More links */}
            <div className="mt-2 border-t-[3px] border-nb-ink pt-4">
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-nb-ink-soft">
                More
              </p>
              <ul className="space-y-2 list-none">
                {NAV_LINKS.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      onClick={close}
                      aria-current={pathname === link.path ? "page" : undefined}
                      className="flex items-center px-1 py-1 text-base font-bold text-nb-ink transition-colors hover:text-nb-coral-deep focus-visible:outline-none"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Drawer footer */}
          <div className="border-t-[3px] border-nb-ink bg-nb-cream-deep p-4">
            <Link
              href="/merge-pdf"
              onClick={close}
              className="nb-btn nb-btn-yellow w-full"
            >
              Merge a PDF <ArrowRight size={15} strokeWidth={3} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

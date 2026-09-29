"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback } from "react";
import {
  Combine,
  Scissors,
  Archive,
  FileText,
  FileImage,
  RotateCw,
  BookOpen,
  Info,
  Mail,
  Shield,
  FileCheck,
  Stamp,
  ChevronLeft,
  ChevronRight,
  Lock,
  Unlock,
} from "lucide-react";
import { useSidebar } from "@/components/SidebarContext";

// ---------------------------------------------------------------------------
// Navigation Data
// ---------------------------------------------------------------------------
const TOOLS = [
  {
    name: "Merge PDF",
    path: "/merge-pdf",
    icon: Combine,
    accent: "bg-nb-lemon",
  },
  {
    name: "Add Watermark",
    path: "/add-watermark",
    icon: Stamp,
    accent: "bg-nb-berry",
  },
  {
    name: "Split PDF",
    path: "/split-pdf",
    icon: Scissors,
    accent: "bg-nb-sky",
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    icon: Archive,
    accent: "bg-nb-lime",
  },
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    icon: FileText,
    accent: "bg-nb-mint",
  },
  {
    name: "Word to PDF",
    path: "/word-to-pdf",
    icon: FileText,
    accent: "bg-nb-mint",
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    icon: FileImage,
    accent: "bg-nb-tangerine",
  },
  {
    name: "PDF to JPG",
    path: "/pdf-to-jpg",
    icon: FileImage,
    accent: "bg-nb-tangerine",
  },
  {
    name: "Rotate PDF",
    path: "/rotate-pdf",
    icon: RotateCw,
    accent: "bg-nb-lilac",
  },
  {
    name: "Lock PDF",
    path: "/lock-pdf",
    icon: Lock,
    accent: "bg-nb-coral",
  },
  {
    name: "Unlock PDF",
    path: "/unlock-pdf",
    icon: Unlock,
    accent: "bg-nb-coral",
  },
];

const RESOURCES = [
  {
    name: "Blog",
    path: "/blog",
    icon: BookOpen,
    accent: "bg-nb-cream-deep",
  },
];

const FOOTER_LINKS = [
  { name: "About", path: "/about", icon: Info },
  { name: "Contact", path: "/contact", icon: Mail },
  { name: "Privacy Policy", path: "/privacy-policy", icon: Shield },
  { name: "Terms", path: "/terms", icon: FileCheck },
];

// ---------------------------------------------------------------------------
// Brand
// ---------------------------------------------------------------------------
function Brand({ collapsed = false }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5 focus-visible:outline-none"
      aria-label="ModifyPDF home"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon shadow-nb-xs transition-transform group-hover:-rotate-6">
        <Image
          src="/logo.png"
          alt=""
          width={22}
          height={22}
          className="h-5 w-5 object-contain"
        />
      </div>
      {!collapsed && (
        <div className="flex min-w-[110px] flex-col">
          <span className="font-display text-[17px] leading-none tracking-tight text-nb-ink">
            Modify<span className="text-nb-coral-deep">PDF</span>
          </span>
          <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-nb-ink-soft/70">
            Free PDF tools
          </span>
        </div>
      )}
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Collapsed Tooltip
// ---------------------------------------------------------------------------
function CollapsedTooltip({ label }) {
  return (
    <span
      className="absolute left-full ml-3 whitespace-nowrap border-[3px] border-nb-ink bg-nb-lemon px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-nb-ink shadow-nb-sm opacity-0 scale-95 -translate-x-2 transition-all duration-200 pointer-events-none z-[100] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0"
      role="tooltip"
    >
      {label}
      <span
        className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-nb-ink"
        aria-hidden="true"
      />
    </span>
  );
}

// ---------------------------------------------------------------------------
// Desktop Nav Link
// ---------------------------------------------------------------------------
function DesktopNavLink({ item, isActive, isCollapsed }) {
  const Icon = item.icon;

  return (
    <Link
      href={item.path}
      aria-current={isActive ? "page" : undefined}
      className={`group relative flex min-h-[46px] items-center gap-2.5 px-2.5 py-2 outline-none transition-all duration-150 ${isCollapsed ? "justify-center" : ""} ${ isActive ? "border-2 border-nb-ink bg-nb-lemon text-nb-ink shadow-nb-xs" : "border-2 border-transparent text-nb-ink-soft hover:border-nb-ink hover:bg-nb-cream-deep hover:text-nb-ink" }`}
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center border-2 border-nb-ink transition-transform group-hover:-rotate-6 ${isActive ? "bg-nb-paper" : item.accent}`}
        aria-hidden="true"
      >
        <Icon size={15} strokeWidth={2.4} />
      </span>

      {!isCollapsed && (
        <span className="flex-1 whitespace-nowrap text-[13px] font-bold">
          {item.name}
        </span>
      )}

      {isCollapsed && <CollapsedTooltip label={item.name} />}
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Section Label
// ---------------------------------------------------------------------------
function SectionLabel({ label, hidden }) {
  if (hidden) return null;
  return (
    <p className="mb-2 px-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-nb-ink-soft/70">
      {label}
    </p>
  );
}

// ---------------------------------------------------------------------------
// Sidebar — Desktop only
// Mobile navigation is handled by HomeHeader.jsx globally
// ---------------------------------------------------------------------------
export default function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, toggleCollapsed } = useSidebar();

  const isToolActive = useCallback(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
    [pathname],
  );

  return (
    <aside
      className={`fixed left-0 top-0 z-50 hidden h-screen flex-col border-r-[3px] border-nb-ink bg-nb-cream transition-[width] duration-300 ease-in-out md:flex ${isCollapsed ? "w-[70px]" : "w-[180px]"}`}
      aria-label="Main navigation"
    >
      {/* Collapse toggle */}
      <button
        onClick={toggleCollapsed}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!isCollapsed}
        className="absolute -right-3.5 top-10 z-50 border-[3px] border-nb-ink bg-nb-lemon p-1 text-nb-ink shadow-nb-xs transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none"
      >
        {isCollapsed ? (
          <ChevronRight size={16} aria-hidden="true" />
        ) : (
          <ChevronLeft size={16} aria-hidden="true" />
        )}
      </button>

      {/* Logo */}
      <div
        className={`mx-0 mb-3 flex shrink-0 items-center justify-center border-b-[3px] border-nb-ink ${ isCollapsed ? "pb-2.5 pt-2.5" : "pb-2.5 pt-2.5 pl-3" }`}
      >
        <Brand collapsed={isCollapsed} />
      </div>

      {/* Nav */}
      <nav
        className="flex-1 overflow-y-auto px-0 pb-3"
        style={{ scrollbarWidth: "none" }}
        aria-label="Tool navigation"
      >
        <SectionLabel label="Tools" hidden={isCollapsed} />
        <ul className="list-none space-y-1">
          {TOOLS.map((tool) => (
            <li key={tool.path}>
              <DesktopNavLink
                item={tool}
                isActive={isToolActive(tool.path)}
                isCollapsed={isCollapsed}
              />
            </li>
          ))}
        </ul>

        <div className="mx-2 mt-4 border-t-2 border-dashed border-nb-ink/40 pt-4">
          <SectionLabel label="Resources" hidden={isCollapsed} />
          <ul className="list-none space-y-1">
            {RESOURCES.map((item) => (
              <li key={item.path}>
                <DesktopNavLink
                  item={item}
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
        <div className="shrink-0 border-t-[3px] border-nb-ink bg-nb-cream-deep px-3.5 py-3.5">
          <nav aria-label="Footer navigation">
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  aria-current={pathname === link.path ? "page" : undefined}
                  className={`py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors focus-visible:outline-none ${ pathname === link.path ? "text-nb-coral-deep" : "text-nb-ink-soft/70 hover:text-nb-ink" }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-nb-ink-soft/70">
            © {new Date().getFullYear()} ModifyPDF
          </p>
        </div>
      )}
    </aside>
  );
}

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
    softColor: "bg-orange-50 text-orange-600",
  },
  {
    name: "Add Watermark",
    path: "/add-watermark",
    icon: Stamp,
    softColor: "bg-teal-50 text-teal-600",
  },
  {
    name: "Split PDF",
    path: "/split-pdf",
    icon: Scissors,
    softColor: "bg-blue-50 text-blue-600",
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    icon: Archive,
    softColor: "bg-green-50 text-green-600",
  },
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    icon: FileText,
    softColor: "bg-indigo-50 text-indigo-600",
  },
  {
    name: "Word to PDF",
    path: "/word-to-pdf",
    icon: FileText,
    softColor: "bg-violet-50 text-violet-600",
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    icon: FileImage,
    softColor: "bg-pink-50 text-pink-600",
  },
  {
    name: "PDF to JPG",
    path: "/pdf-to-jpg",
    icon: FileImage,
    softColor: "bg-rose-50 text-rose-600",
  },
  {
    name: "Rotate PDF",
    path: "/rotate-pdf",
    icon: RotateCw,
    softColor: "bg-amber-50 text-amber-600",
  },
  {
    name: "Lock PDF",
    path: "/lock-pdf",
    icon: Lock,
    softColor: "bg-red-50 text-red-600",
  },
  {
    name: "Unlock PDF",
    path: "/unlock-pdf",
    icon: Unlock,
    softColor: "bg-emerald-50 text-emerald-600",
  },
];

const RESOURCES = [
  {
    name: "Blog",
    path: "/blog",
    icon: BookOpen,
    softColor: "bg-slate-100 text-slate-700",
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
      className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
      aria-label="ModifyPDF home"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-red-100 shadow-sm">
        <Image
          src="/logo.png"
          alt="ModifyPDF logo"
          width={24}
          height={24}
          className="h-6 w-6 object-contain"
        />
      </div>
      {!collapsed && (
        <div className="flex min-w-[120px] flex-col">
          <span className="text-base font-black tracking-tight text-gray-900 transition-colors group-hover:text-red-600">
            Modify<span className="text-red-600">PDF</span>
          </span>
          <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
            Free PDF Tools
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
      className="
        absolute left-full ml-4 whitespace-nowrap border border-gray-200
        bg-white px-3 py-1.5 text-sm font-semibold text-gray-900 shadow-xl
        opacity-0 scale-95 -translate-x-2 transition-all duration-200
        pointer-events-none z-[100]
        group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0
      "
      role="tooltip"
    >
      {label}
      <span
        className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-white"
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
      className={`
        group relative flex min-h-[46px] items-center gap-3 px-3 py-2.5
        transition-all duration-200 outline-none
        focus-visible:ring-2 focus-visible:ring-red-500
        ${isCollapsed ? "justify-center mt-1" : ""}
        ${
          isActive
            ? "bg-gray-900 text-white ring-1 ring-white shadow-sm"
            : "text-gray-600 hover:bg-gray-200 hover:text-gray-900"
        }
      `}
    >
      <span
        className={`
    flex h-9 w-9 shrink-0 items-center justify-center transition-all
    ${item.softColor}
    ${isActive ? "ring-1 ring-white shadow-sm" : ""}
  `}
        aria-hidden="true"
      >
        <Icon size={18} />
      </span>

      {!isCollapsed && (
        <>
          <span className="flex-1 whitespace-nowrap text-sm font-semibold">
            {item.name}
          </span>
        </>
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
    <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-[0.22em] text-gray-400">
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
      className={`
        fixed left-0 top-0 z-50 hidden h-screen flex-col
        border-r border-gray-300 bg-gray-50 shadow-xl shadow-gray-100/50
        transition-[width] duration-300 ease-in-out md:flex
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
          absolute -right-3 top-8 z-50 rounded-2xl border border-gray-300 bg-white p-1
          text-gray-500 shadow-lg transition-transform hover:scale-105 hover:text-red-600
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500
        "
      >
        {isCollapsed ? (
          <ChevronRight size={16} aria-hidden="true" />
        ) : (
          <ChevronLeft size={16} aria-hidden="true" />
        )}
      </button>

      {/* Logo */}
      <div className="mx-4 mb-4 flex shrink-0 items-center justify-center border-b border-gray-200 pb-3 pt-3">
        <Brand collapsed={isCollapsed} />
      </div>

      {/* Nav */}
      <nav
        className="flex-1 overflow-y-auto px-3 pb-3"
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

        <div className="mt-4 border-t border-gray-200 pt-4">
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
        <div className="shrink-0 border-t border-gray-200 px-4 py-4">
          <nav aria-label="Footer navigation">
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  aria-current={pathname === link.path ? "page" : undefined}
                  className={`
                    py-1 text-xs font-medium transition-colors
                    focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-500
                    ${
                      pathname === link.path
                        ? "text-red-600"
                        : "text-gray-400 hover:text-gray-700"
                    }
                  `}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>
          <p className="mt-3 text-xs text-gray-400">
            © {new Date().getFullYear()} ModifyPDF
          </p>
        </div>
      )}
    </aside>
  );
}

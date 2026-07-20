"use client";

import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { SidebarProvider, useSidebar } from "@/components/SidebarContext";

// ---------------------------------------------------------------------------
// Route Announcer
// Announces page navigation to screen readers (WCAG 2.1 SPA requirement)
// ---------------------------------------------------------------------------
function RouteAnnouncer() {
  const pathname = usePathname();
  const announcerRef = useRef(null);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (!announcerRef.current) return;

    const title = document.title || pathname;
    announcerRef.current.textContent = "";

    const timer = setTimeout(() => {
      if (announcerRef.current) {
        announcerRef.current.textContent = `Navigated to ${title}`;
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      ref={announcerRef}
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    />
  );
}

// ---------------------------------------------------------------------------
// Loading Fallback
// ---------------------------------------------------------------------------
function PageLoadingFallback() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-3">
        <div
          className="w-8 h-8 border-2 border-blue-600 border-t-transparent
                     rounded-full animate-spin"
          aria-hidden="true"
        />
        <p className="text-sm text-gray-500">Loading…</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Inner shell — consumes sidebar context for correct margin
// ---------------------------------------------------------------------------
function ShellInner({ children }) {
  const pathname = usePathname();
  const { isCollapsed } = useSidebar();
  const isHome = pathname === "/";

  if (isHome) {
    return (
      <div id="main-content" className="min-h-screen">
        <Suspense fallback={<PageLoadingFallback />}>{children}</Suspense>
      </div>
    );
  }

  return (
    <>
      <Sidebar />
      <div
        id="main-content"
        className={[
          "min-h-screen flex flex-col",
          // Smooth margin transition matches sidebar width transition
          "transition-[margin-left] duration-300 ease-in-out",
          // Mobile: offset for fixed top nav bar (60px)
          "pt-[60px] md:pt-0",
          // Desktop: margin matches sidebar width
          isCollapsed ? "md:ml-[80px]" : "md:ml-[220px]",
        ].join(" ")}
      >
        <main className="flex-1 px-4 sm:px-6 md:px-8 lg:px-10 pt-2 sm:pt-4 pb-6 sm:pb-8">
          <Suspense fallback={<PageLoadingFallback />}>{children}</Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// AppShell — root shell wrapping all non-homepage routes
// ---------------------------------------------------------------------------
export default function AppShell({ children }) {
  return (
    // SidebarProvider wraps both Sidebar and the content area
    // so they share a single source of truth for collapsed state
    <SidebarProvider>
      <RouteAnnouncer />
      <ShellInner>{children}</ShellInner>
    </SidebarProvider>
  );
}

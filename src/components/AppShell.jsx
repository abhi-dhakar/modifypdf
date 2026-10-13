"use client";

import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import HomeHeader from "@/components/HomeHeader";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import { SidebarProvider, useSidebar } from "@/components/SidebarContext";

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

function PageLoadingFallback() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12" aria-hidden="true">
          <span className="absolute inset-0 border-[3px] border-nb-ink bg-nb-coral" />
          <span className="absolute inset-0 border-[3px] border-nb-ink bg-nb-lemon animate-ping" />
          <span className="absolute inset-[11px] bg-nb-ink" />
        </div>
        <p className="nb-chip">Loading…</p>
      </div>
    </div>
  );
}

function ShellInner({ children }) {
  const pathname = usePathname();
  const { isCollapsed } = useSidebar();
  const isHome = pathname === "/";
  const isProcessingPage = pathname.endsWith("/processing");

  if (isHome) {
    return (
      <div id="main-content" className="min-h-screen bg-nb-cream">
        <Suspense fallback={<PageLoadingFallback />}>{children}</Suspense>
        <Footer />
      </div>
    );
  }

  return (
    <>
      {/* Desktop: sidebar, Mobile: HomeHeader handles nav */}
      <Sidebar />

      {/* Mobile-only header — hidden on md+ where sidebar is visible */}
      <div className="md:hidden">
        <HomeHeader mobileFixed />
      </div>

      <div
        id="main-content"
        className={[
          "min-h-screen flex flex-col bg-nb-cream",
          "transition-[margin-left] duration-300 ease-in-out",
          "pt-[56px] md:pt-0",
          isCollapsed ? "md:ml-[70px]" : "md:ml-[180px]",
        ].join(" ")}
      >
        <main className="flex-1 px-4 sm:px-6 md:px-8 lg:px-10 pt-2 sm:pt-4 pb-6 sm:pb-8">
          <Suspense fallback={<PageLoadingFallback />}>{children}</Suspense>
        </main>
        {!isProcessingPage && (
          <HighRevenueBanner placement="sitewide-page-bottom" />
        )}
        <Footer />
      </div>
    </>
  );
}

export default function AppShell({ children }) {
  return (
    <SidebarProvider>
      <RouteAnnouncer />
      <ShellInner>{children}</ShellInner>
    </SidebarProvider>
  );
}

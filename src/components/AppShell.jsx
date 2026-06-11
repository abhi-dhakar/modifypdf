"use client";

import { usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";

export default function AppShell({ children }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) {
    return (
      <div id="main-content" className="min-h-screen">
        {children}
      </div>
    );
  }

  return (
    <>
      <Sidebar />
      <div
        id="main-content"
        className="md:ml-[220px] min-h-screen flex flex-col pt-[60px] md:pt-0"
      >
        <div className="flex-1 px-4 sm:px-6 md:px-8 lg:px-10 pt-2 sm:pt-4 pb-6 sm:pb-8">
          {children}
        </div>
        <Footer />
      </div>
    </>
  );
}

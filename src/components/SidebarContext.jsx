"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

const COLLAPSED_KEY = "sidebar-collapsed";

const SidebarContext = createContext({
  isCollapsed: false,
  toggleCollapsed: () => {},
});

/**
 * Provides sidebar collapsed state to all children.
 * Persists preference to localStorage.
 */
export function SidebarProvider({ children }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Read persisted preference after hydration
  // (cannot read localStorage during SSR)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(COLLAPSED_KEY);
      if (stored !== null) setIsCollapsed(stored === "true");
    } catch {
      // localStorage unavailable — use default
    }
    setHydrated(true);
  }, []);

  const toggleCollapsed = useCallback(() => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(COLLAPSED_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return (
    <SidebarContext.Provider value={{ isCollapsed, toggleCollapsed, hydrated }}>
      {children}
    </SidebarContext.Provider>
  );
}

/**
 * Hook to consume sidebar state.
 * Must be used inside <SidebarProvider>.
 */
export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
}

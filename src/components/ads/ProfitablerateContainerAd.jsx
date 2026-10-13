"use client";

import { useEffect, useRef } from "react";
import { PROFITABLERATE_NATIVE_AD } from "./adUnits";

export default function ProfitablerateContainerAd() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scriptId = "profitablerate-native-ad-script";
    if (document.getElementById(scriptId)) return;

    const script = document.createElement("script");
    script.id = scriptId;
    script.async = true;
    script.dataset.cfasync = "false";
    script.src = PROFITABLERATE_NATIVE_AD.src;
    container.before(script);
  }, []);

  return (
    <aside className="mx-auto my-8 max-w-3xl" aria-label="Advertisement">
      <p className="mb-2 text-center font-mono text-[10px] font-bold uppercase tracking-widest text-nb-ink-soft">
        Advertisement
      </p>
      <div
        ref={containerRef}
        id={PROFITABLERATE_NATIVE_AD.containerId}
        className="min-h-[120px]"
      />
    </aside>
  );
}

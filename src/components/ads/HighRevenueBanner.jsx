"use client";

import { useEffect, useRef, useState } from "react";
import { HIGH_REVENUE_UNITS } from "./adUnits";

const initializedSlots = new WeakMap();
const pendingSlots = [];
let isLoadingSlot = false;

function getResponsiveUnit() {
  if (window.matchMedia("(min-width: 768px)").matches) {
    return HIGH_REVENUE_UNITS.desktop;
  }
  if (window.matchMedia("(min-width: 480px)").matches) {
    return HIGH_REVENUE_UNITS.medium;
  }
  return HIGH_REVENUE_UNITS.mobile;
}

function processNextSlot() {
  if (isLoadingSlot) return;

  let request = pendingSlots.shift();
  while (
    request &&
    (initializedSlots.get(request.container)?.request !== request ||
      !request.container.isConnected)
  ) {
    request = pendingSlots.shift();
  }
  if (!request) return;

  isLoadingSlot = true;
  const { container, unit } = request;
  window.atOptions = {
    key: unit.key,
    format: "iframe",
    width: unit.width,
    height: unit.height,
    params: {},
  };

  const script = document.createElement("script");
  script.type = "text/javascript";
  script.async = false;
  script.src = unit.src;

  let finished = false;
  let timeoutId;
  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(timeoutId);
    isLoadingSlot = false;
    processNextSlot();
  };

  script.addEventListener("load", finish, { once: true });
  script.addEventListener("error", finish, { once: true });
  container.appendChild(script);
  timeoutId = window.setTimeout(() => {
    script.remove();
    finish();
  }, 15000);
}

function initializeSlot(container, unit) {
  const existing = initializedSlots.get(container);
  if (existing?.key === unit.key) return;

  container.replaceChildren();
  const request = { container, unit };
  initializedSlots.set(container, { key: unit.key, request });
  pendingSlots.push(request);
  processNextSlot();
}

export default function HighRevenueBanner({ placement, format = "responsive" }) {
  const slotRef = useRef(null);
  const [unit, setUnit] = useState(
    format === "rectangle" ? HIGH_REVENUE_UNITS.rectangle : null,
  );

  useEffect(() => {
    if (format === "rectangle") return;

    const updateUnit = () => {
      const nextUnit = getResponsiveUnit();
      setUnit((current) => (current?.key === nextUnit.key ? current : nextUnit));
    };

    updateUnit();
    window.addEventListener("resize", updateUnit, { passive: true });
    return () => window.removeEventListener("resize", updateUnit);
  }, [format]);

  useEffect(() => {
    if (unit && slotRef.current) initializeSlot(slotRef.current, unit);
  }, [unit]);

  const sizeClass =
    format === "rectangle"
      ? "h-[250px] w-[300px] max-w-full"
      : "h-[50px] w-[320px] max-w-full min-[480px]:h-[60px] min-[480px]:w-[468px] min-[768px]:h-[90px] min-[768px]:w-[728px]";

  return (
    <aside
      className="mx-auto my-8 flex w-full justify-center"
      aria-label="Advertisement"
      data-ad-placement={placement}
    >
      <div className="w-fit max-w-full">
        <p className="mb-1 text-center font-mono text-[10px] font-bold uppercase tracking-widest text-nb-ink-soft">
          Advertisement
        </p>
        <div className={`${sizeClass} overflow-hidden`}>
          <div
            ref={slotRef}
            className="h-full w-full"
            data-ad-unit={unit?.key || undefined}
            aria-label={`Advertisement placement: ${placement}`}
          />
        </div>
      </div>
    </aside>
  );
}

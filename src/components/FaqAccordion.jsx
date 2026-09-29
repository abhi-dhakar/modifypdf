"use client";

import { useState, useId } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Accessible FAQ accordion.
 * Each item follows WAI-ARIA Disclosure pattern:
 * - button has aria-expanded + aria-controls
 * - panel has matching id + role="region" + aria-labelledby
 */
export default function FaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);
  const baseId = useId();

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((item, i) => {
        const isOpen = openIndex === i;
        const buttonId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <div
            key={`${item.q}-${i}`}
            className={`overflow-hidden border-[3px] border-nb-ink bg-nb-paper transition-shadow ${ isOpen ? "bg-nb-lemon-soft shadow-nb" : "shadow-nb-xs hover:shadow-nb-sm" }`}
          >
            <button
              id={buttonId}
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex min-h-[52px] w-full touch-manipulation items-center justify-between gap-3 px-4 py-4 text-left focus-visible:outline-none sm:px-5"
            >
              <span className="pr-2 text-sm font-bold leading-snug text-nb-ink sm:text-base">
                {item.q}
              </span>
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-nb-ink bg-nb-paper"
                aria-hidden="true"
              >
                <ChevronDown
                  size={15}
                  strokeWidth={3}
                  className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              </span>
            </button>

            {/* Panel — always in DOM for accessibility, visibility controlled by height */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t-2 border-dashed border-nb-ink/40 px-4 pb-4 pt-3.5 sm:px-5"
            >
              <p className="text-xs leading-relaxed text-nb-ink-soft sm:text-sm">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

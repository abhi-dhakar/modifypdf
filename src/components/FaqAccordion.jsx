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
            className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-shadow hover:shadow-sm"
          >
            <button
              id={buttonId}
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="
                w-full flex items-center justify-between gap-3
                px-4 sm:px-5 py-4 text-left touch-manipulation
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-blue-500 focus-visible:ring-inset
                min-h-[48px]
              "
            >
              <span className="font-medium text-sm sm:text-base text-gray-800 pr-2">
                {item.q}
              </span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`
                  text-gray-400 shrink-0 transition-transform duration-200
                  ${isOpen ? "rotate-180" : ""}
                `}
              />
            </button>

            {/* Panel — always in DOM for accessibility, visibility controlled by height */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-4 sm:px-5 pb-4"
            >
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
